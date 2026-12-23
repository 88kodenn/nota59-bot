'''Статистика посещений каталога: события пишутся в orders.db, отчёт приходит командой /stats.'''
import json
import logging
import os
import sys
import time
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit

import orders

logger = logging.getLogger('catalog.stats')
BASE = Path(__file__).resolve().parent
TZ_OFFSET = 5 * 3600
KINDS = ('open', 'view')
MAX_PER_HOUR = 300
_names = None


def init_db():
    with orders._connect() as conn:
        conn.execute('''CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL,
            user_id INTEGER NOT NULL, kind TEXT NOT NULL,
            product TEXT NOT NULL DEFAULT '')''')
        conn.execute('CREATE INDEX IF NOT EXISTS events_ts ON events (ts)')


def _catalog_names():
    global _names
    if _names is None:
        loader = getattr(sys.modules.get('__main__'), 'load_catalog', None)
        try:
            body = loader()[0] if loader else b'{}'
            items = json.loads(body).get('items', [])
            _names = {item['name'] for item in items if isinstance(item, dict) and item.get('name')}
        except Exception:
            logger.exception('Каталог для статистики не загружен')
            _names = set()
    return _names


def record(payload):
    if not isinstance(payload, dict):
        raise ValueError('Некорректный запрос')
    user = orders.validate_init_data(payload.get('initData'), os.environ.get('BOT_TOKEN', ''))
    kind = payload.get('kind')
    if kind not in KINDS:
        raise ValueError('Некорректный тип события')
    product = ''
    if kind == 'view':
        name = payload.get('name')
        if not isinstance(name, str) or not 1 <= len(name) <= 120:
            raise ValueError('Некорректное название аромата')
        names = _catalog_names()
        if names and name not in names:
            raise ValueError('Неизвестный аромат')
        product = name
    now = int(time.time())
    with orders._connect() as conn:
        recent = conn.execute('SELECT COUNT(*) FROM events WHERE user_id=? AND ts>?', (user['id'], now - 3600)).fetchone()[0]
        if recent >= MAX_PER_HOUR:
            return dict(ok=True, skipped=True)
        conn.execute('INSERT INTO events (ts, user_id, kind, product) VALUES (?, ?, ?, ?)', (now, user['id'], kind, product))
    return dict(ok=True)


def _period_start(days):
    local_now = int(time.time()) + TZ_OFFSET
    return local_now - local_now % 86400 - (days - 1) * 86400 - TZ_OFFSET


def _fmt_day(value):
    year, month, day = value.split('-')
    return f'{day}.{month}'


def build_report(days):
    start = _period_start(days)
    with orders._connect() as conn:
        first = conn.execute('SELECT MIN(ts) FROM events').fetchone()[0]
        per_day = conn.execute('''SELECT date(ts + ?, 'unixepoch') AS d, COUNT(DISTINCT user_id), SUM(kind = 'open'), SUM(kind = 'view')
            FROM events WHERE ts >= ? GROUP BY d ORDER BY d DESC''', (TZ_OFFSET, start)).fetchall()
        total_people = conn.execute('SELECT COUNT(DISTINCT user_id) FROM events WHERE ts >= ?', (start,)).fetchone()[0]
        top = conn.execute('''SELECT product, COUNT(*), COUNT(DISTINCT user_id) FROM events
            WHERE kind = 'view' AND ts >= ? GROUP BY product ORDER BY 2 DESC, 3 DESC, product LIMIT 10''', (start,)).fetchall()
        order_row = conn.execute('''SELECT COUNT(*), COALESCE(SUM(total), 0) FROM orders
            WHERE created_at >= ? AND status != 'cancelled' ''', (start,)).fetchone()
    if first is None:
        return 'Статистика пока пустая: посещения появятся после ближайших открытий каталога.'
    since = time.strftime('%d.%m.%Y %H:%M', time.gmtime(first + TZ_OFFSET))
    lines = [
        f'📊 НОТА 59 — статистика за {days} дн.',
        f'Учёт ведётся с {since} (время +05).',
        '',
        'По дням: люди / открытия / просмотры ароматов',
    ]
    for row in per_day:
        lines.append(f'{_fmt_day(row[0])} — {row[1]} / {row[2]} / {row[3]}')
    lines += ['', f'Уникальных посетителей за период: {total_people}', '']
    if top:
        lines.append('Топ ароматов (просмотры / людей):')
        for index, row in enumerate(top, 1):
            lines.append(f'{index}. {row[0]} — {row[1]} / {row[2]}')
    else:
        lines.append('Просмотров ароматов пока нет.')
    lines += ['', f'Заказов за период: {order_row[0]} на {orders._money(order_row[1])}']
    return '\n'.join(lines)


def _owner_ids():
    ids = set()
    value = os.environ.get('SELLER_CHAT_ID', '')
    if value.lstrip('-').isdigit():
        ids.add(int(value))
    try:
        import main as bot_main
        ids.add(int(bot_main.SECURITY_OWNER_ID))
    except Exception:
        logger.debug('SECURITY_OWNER_ID недоступен для /stats')
    return ids


async def stats_command(update, context):
    message, user, chat = update.effective_message, update.effective_user, update.effective_chat
    if message is None or user is None or chat is None:
        return
    if chat.type != 'private' or user.id not in _owner_ids():
        return
    days = 7
    if context.args:
        try:
            days = max(1, min(90, int(context.args[0])))
        except ValueError:
            pass
    try:
        text = build_report(days)
    except Exception:
        logger.exception('Не удалось собрать статистику')
        text = 'Не удалось собрать статистику. Подробности в логах.'
    await message.reply_text(text)


def _patch(cls):
    old_post, old_send = cls.do_POST, cls._send
    try:
        script = b'<script>' + (BASE / 'web_stats.js').read_bytes() + b'</script>'
    except OSError:
        logger.exception('web_stats.js не найден')
        script = b''

    def do_POST(self):
        if urlsplit(self.path).path != '/api/track':
            return old_post(self)
        try:
            self._json(200, record(self._read_json()))
        except ValueError as exc:
            self._error(400, str(exc))
        except Exception:
            logger.exception('Ошибка записи статистики')
            self._error(500, 'Внутренняя ошибка сервера')

    def _send(self, status, body, mime):
        if script and status == 200 and mime.startswith('text/html') and b'id="catalog"' in body and b'</body>' in body:
            body = body.replace(b'</body>', script + b'</body>', 1)
        return old_send(self, status, body, mime)

    cls.do_POST = do_POST
    cls._send = _send
    cls._n59_stats = True


def install_http():
    for cls in BaseHTTPRequestHandler.__subclasses__():
        if cls.__name__ == 'Handler' and all(hasattr(cls, name) for name in ('_json', '_error', '_read_json', '_send')):
            if not getattr(cls, '_n59_stats', False):
                _patch(cls)
            return True
    return False


def register(application):
    from telegram.ext import CommandHandler

    try:
        init_db()
        if not install_http():
            logger.warning('HTTP-обработчик каталога не найден: посещения не записываются')
    except Exception:
        logger.exception('Статистика посещений не запущена')
        return
    application.add_handler(CommandHandler('stats', stats_command))
