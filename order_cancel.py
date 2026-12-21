import json
import logging
import time
import urllib.request

import orders

logger = logging.getLogger('catalog.order_cancel')


def _notify_cancelled(order, bot_token, seller_chat_id):
    if not bot_token or not seller_chat_id:
        logger.warning('Seller notification not configured for %s', order['order_number'])
        return False
    username = order.get('username') or ''
    text = '\n'.join([
        'Заказ ' + order['order_number'] + ' отменён покупателем',
        'Покупатель: ' + order['customer_name'],
        'Контакт: ' + order['contact'],
        'Сумма: ' + orders._money(order['total']),
    ] + (['Telegram: @' + username] if username else []))
    try:
        body = json.dumps(dict(chat_id=seller_chat_id, text=text), ensure_ascii=False).encode()
        request = urllib.request.Request(
            'https://api.telegram.org/bot' + bot_token + '/sendMessage',
            data=body,
            headers={'Content-Type': 'application/json'},
        )
        with urllib.request.urlopen(request, timeout=10) as response:
            return bool(json.loads(response.read()).get('ok'))
    except Exception:
        logger.error('Seller cancel notification failed for %s', order['order_number'])
        return False


def cancel_order(order_number, init_data, bot_token, seller_chat_id):
    if not isinstance(order_number, str) or not 1 <= len(order_number) <= 20:
        raise ValueError('Некорректный номер заказа')
    user = orders.validate_init_data(init_data, bot_token)
    with orders._connect() as conn:
        cursor = conn.execute(
            "UPDATE orders SET status='cancelled', updated_at=? WHERE order_number=? AND user_id=? AND status='new'",
            (int(time.time()), order_number, user['id']),
        )
        changed = cursor.rowcount == 1
    order = orders.get_order(order_number, user['id'])
    label = orders.STATUS_LABELS['cancelled']
    if changed:
        notified = _notify_cancelled(order, bot_token, seller_chat_id)
        return dict(ok=True, order_number=order_number, status='cancelled', status_label=label, seller_notified=notified)
    if order['status'] == 'cancelled':
        return dict(ok=True, order_number=order_number, status='cancelled', status_label=label, seller_notified=False)
    raise ValueError('Заказ уже подтверждён или отправлен. Чтобы отменить его, свяжитесь с продавцом.')
