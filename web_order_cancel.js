(() => {
'use strict';
if(window.n59CancelV1)return;window.n59CancelV1=true;
const $=id=>document.getElementById(id),initData=()=>window.Telegram?.WebApp?.initData||'',money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const style=document.createElement('style');style.textContent=`
#n59-order-cancel{display:block;width:100%;min-height:48px;margin:12px 0;padding:12px;border:1px solid #a85d5d;border-radius:8px;background:#211b13;color:#e0a0a0;font:500 14px var(--sans)}
#n59-order-cancel:disabled{opacity:.5}
#n59-cancel-list{margin:0 0 12px;font:400 14px/1.7 var(--sans);overflow-wrap:anywhere}
#n59-cancel-list .n59-cancel-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}
#n59-cancel-list button{flex-shrink:0;min-height:40px;padding:8px 14px;border:1px solid #a85d5d;border-radius:8px;background:none;color:#e0a0a0;font:500 13px var(--sans)}
#n59-cancel-list button:disabled{opacity:.5}
`;document.head.append(style);
async function api(url,options={}){
 const response=await fetch(url,{cache:'no-store',...options});let result;
 try{result=await response.json();}catch{throw new Error('Неожиданный ответ сервера. Проверьте «Мои заказы».');}
 if(!response.ok||!result.ok)throw new Error(result.error||'Ошибка сервера');return result;
}
function ask(text){
 return new Promise(resolve=>{
  const app=window.Telegram?.WebApp;
  if(app&&typeof app.showConfirm==='function'){try{app.showConfirm(text,ok=>resolve(Boolean(ok)));return;}catch{}}
  resolve(window.confirm(text));
 });
}
function mount(){
 const history=$('n59-order-history'),result=$('n59-order-result');
 if(!history||!result||$('n59-order-cancel'))return;
 const button=document.createElement('button'),box=document.createElement('div');
 button.id='n59-order-cancel';button.type='button';button.textContent='Отменить заказ';
 box.id='n59-cancel-list';box.setAttribute('role','status');
 history.after(button);result.after(box);
 const say=text=>{box.replaceChildren();box.textContent=text;};
 button.addEventListener('click',async()=>{
  if(button.disabled)return;
  if(!initData()){say('Откройте каталог заново через Telegram.');return;}
  button.disabled=true;say('Загружаем заказы…');
  try{
   const answer=await api('/api/orders?init='+encodeURIComponent(initData()));
   const open=answer.orders.filter(order=>order.status==='new');
   if(!open.length){say('Нет заказов, которые можно отменить. Подтверждённые и отправленные заказы отменяются через продавца.');return;}
   box.replaceChildren();
   for(const order of open){
    const row=document.createElement('div'),label=document.createElement('span'),cancel=document.createElement('button');
    row.className='n59-cancel-row';label.textContent='№'+order.order_number+' — '+money(order.total);cancel.type='button';cancel.textContent='Отменить';
    cancel.addEventListener('click',async()=>{
     if(cancel.disabled)return;
     if(!await ask('Отменить заказ №'+order.order_number+'?'))return;
     cancel.disabled=true;cancel.textContent='Отменяем…';
     try{
      await api('/api/orders/'+encodeURIComponent(order.order_number)+'/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:initData()})});
      label.textContent='№'+order.order_number+' — отменён';cancel.remove();
     }catch(e){cancel.disabled=false;cancel.textContent='Отменить';label.textContent='№'+order.order_number+' — '+e.message;}
    });
    row.append(label,cancel);box.append(row);
   }
  }catch(e){say(e.message);}
  finally{button.disabled=false;}
 });
}
new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});mount();
})();

// Cancel button inside the home-screen «Мои заказы» dialog.
(() => {
'use strict';
if(window.n59HomeCancelV1)return;window.n59HomeCancelV1=true;
const initData=()=>window.Telegram?.WebApp?.initData||'';
const style=document.createElement('style');style.textContent=`
#n59-history-content .n59-home-cancel{display:block;width:100%;min-height:44px;margin:12px 0 4px;padding:10px 14px;border:1px solid #a85d5d;border-radius:8px;background:none;color:#e0a0a0;font:500 13px var(--sans)}
#n59-history-content .n59-home-cancel:disabled{opacity:.5}
#n59-history-content p.n59-cancel-note{color:#e0a0a0}
`;document.head.append(style);
function ask(text){
 return new Promise(resolve=>{
  const app=window.Telegram?.WebApp;
  if(app&&typeof app.showConfirm==='function'){try{app.showConfirm(text,ok=>resolve(Boolean(ok)));return;}catch{}}
  resolve(window.confirm(text));
 });
}
async function send(number){
 const response=await fetch('/api/orders/'+encodeURIComponent(number)+'/cancel',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:initData()})});
 let answer;try{answer=await response.json();}catch{throw new Error('Неожиданный ответ сервера. Нажмите «Обновить».');}
 if(!response.ok||!answer.ok)throw new Error(answer.error||'Не удалось отменить заказ');return answer;
}
function note(card,text){
 let p=card.querySelector('.n59-cancel-note');
 if(!p){p=document.createElement('p');p.className='n59-cancel-note';p.setAttribute('role','status');card.append(p);}
 p.textContent=text;
}
function decorate(){
 const box=document.getElementById('n59-history-content');if(!box)return;
 for(const card of box.querySelectorAll('article')){
  if(card.querySelector('.n59-home-cancel'))continue;
  const match=/^Заказ №(.+)$/.exec((card.querySelector('h3')?.textContent||'').trim());
  if(!match)continue;
  const number=match[1].trim(),status=Array.from(card.querySelectorAll('p')).find(p=>p.textContent.trim().startsWith('Статус:'));
  if(!status||status.textContent.trim()!=='Статус: новый')continue;
  const button=document.createElement('button');button.type='button';button.className='n59-home-cancel';button.textContent='Отменить заказ';
  button.addEventListener('click',async()=>{
   if(button.disabled)return;
   if(!initData()){note(card,'Откройте каталог заново через Telegram.');return;}
   if(!await ask('Отменить заказ №'+number+'?'))return;
   button.disabled=true;button.textContent='Отменяем…';
   try{
    const answer=await send(number);
    status.textContent='Статус: '+(answer.status_label||'отменён');button.remove();
    note(card,answer.seller_notified?'Заказ отменён. Продавец уведомлён.':'Заказ отменён.');
   }catch(e){button.disabled=false;button.textContent='Отменить заказ';note(card,e.message);}
  });
  card.append(button);
 }
}
new MutationObserver(decorate).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate,{once:true});decorate();
})();
