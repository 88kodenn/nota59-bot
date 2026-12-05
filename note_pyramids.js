(() => {
'use strict';
let uid=0;
const art=Object.create(null);
const grad=(type,stops)=>{const id='g'+(++uid);const stopsMarkup=stops.map(([o,c])=>`<stop offset='${o}' stop-color='${c}'/>`).join('');const def=type==='rad'?`<radialGradient id='${id}' cx='35%' cy='30%' r='75%'>${stopsMarkup}</radialGradient>`:`<linearGradient id='${id}' x1='0' y1='0' x2='0' y2='1'>${stopsMarkup}</linearGradient>`;return {id,defs:`<defs>${def}</defs>`};};
const M={
citrus([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);return `${g.defs}<circle cx='32' cy='34' r='20' fill='url(#${g.id})'/><path d='M32 14v40M12 34h40M18 20l28 28M46 20L18 48' stroke='${c}' stroke-width='2' opacity='.65' stroke-linecap='round'/><path d='M40 12q8-6 14 0-6 6-14 0z' fill='${c}'/>`;},
fruit([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);return `${g.defs}<path d='M32 12c14 0 22 10 22 22s-8 20-22 20-22-8-22-20 8-22 22-22z' fill='url(#${g.id})'/><path d='M24 22c6-4 14-4 18 2' stroke='#fff' stroke-opacity='.55' stroke-width='3' stroke-linecap='round'/><path d='M32 12c2-6 8-8 12-6-2 6-8 8-12 6z' fill='${c}'/>`;},
spice([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<path d='M18 28h28v20a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z' fill='url(#${g.id})'/><path d='M22 28c2-6 18-6 20 0z' fill='${c}'/><circle cx='26' cy='40' r='2' fill='#fff' opacity='.5'/><circle cx='38' cy='44' r='2' fill='#fff' opacity='.35'/><rect x='26' y='18' width='12' height='6' rx='2' fill='${c}'/>`;},
flower([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);let petals='';for(let i=0;i<5;i++){const ang=i*72;petals+=`<ellipse cx='32' cy='20' rx='7' ry='12' fill='url(#${g.id})' transform='rotate(${ang} 32 32)'/>`;}return `${g.defs}${petals}<circle cx='32' cy='32' r='6' fill='${c}'/>`;},
wood([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<ellipse cx='32' cy='32' rx='20' ry='13' fill='url(#${g.id})'/><ellipse cx='32' cy='32' rx='13' ry='8' fill='none' stroke='${c}' stroke-width='2'/><ellipse cx='32' cy='32' rx='6' ry='4' fill='none' stroke='${c}' stroke-width='2'/><path d='M12 32h40' stroke='${c}' stroke-width='1.5' opacity='.5'/>`;},
resin([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);return `${g.defs}<path d='M32 10c10 8 16 16 16 24a16 16 0 1 1-32 0c0-8 6-16 16-24z' fill='url(#${g.id})'/><path d='M26 22c4-4 10-4 12 0' stroke='#fff' stroke-opacity='.5' stroke-width='3' stroke-linecap='round'/><circle cx='32' cy='40' r='3' fill='${c}' opacity='.6'/>`;},
gourmand([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<path d='M20 40c0-10 8-16 12-16s12 6 12 16-8 12-12 12-12-2-12-12z' fill='url(#${g.id})'/><path d='M24 36c4-4 12-4 16 0' stroke='${c}' stroke-width='2' fill='none'/><path d='M32 24V12' stroke='${c}' stroke-width='3' stroke-linecap='round'/><circle cx='32' cy='10' r='3' fill='${c}'/>`;},
leather([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<rect x='14' y='18' width='36' height='28' rx='6' fill='url(#${g.id})'/><path d='M20 24h24M20 40h24' stroke='${c}' stroke-width='2' stroke-dasharray='4 3'/><path d='M22 18v28M42 18v28' stroke='${c}' stroke-width='1.5' opacity='.6'/>`;},
musk([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);return `${g.defs}<circle cx='32' cy='32' r='18' fill='url(#${g.id})'/><circle cx='26' cy='28' r='6' fill='#fff' opacity='.35'/><circle cx='38' cy='36' r='4' fill='#fff' opacity='.25'/>`;},
herb([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<path d='M32 56V20' stroke='${c}' stroke-width='3' stroke-linecap='round'/><path d='M32 28c-10-2-16-10-14-16 8 0 14 6 14 16z' fill='url(#${g.id})'/><path d='M32 36c10-2 16-10 14-16-8 0-14 6-14 16z' fill='url(#${g.id})'/>`;},
marine([a,b,c]){const g=grad('lin',[[0,a],[1,b]]);return `${g.defs}<path d='M8 40c8-8 16-8 24 0s16 8 24 0' stroke='${c}' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M8 48c8-8 16-8 24 0s16 8 24 0' stroke='${c}' stroke-width='2' fill='none' opacity='.6'/><circle cx='32' cy='22' r='6' fill='url(#${g.id})'/>`;},
misc([a,b,c]){const g=grad('rad',[[0,a],[1,b]]);return `${g.defs}<path d='M32 10c8 10 14 18 14 26a14 14 0 1 1-28 0c0-8 6-16 14-26z' fill='url(#${g.id})'/><circle cx='28' cy='34' r='3' fill='#fff' opacity='.5'/><path d='M40 20l4-4' stroke='${c}' stroke-width='2'/>`;}
};
const NOTE_ART={
'орегано':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'перец':['spice',['#9e9e9e','#424242','#212121']],
'бергамот':['citrus',['#f7e96b','#e2b93b','#7a8b2f']],
'ладан':['resin',['#fff8e1','#ffe0b2','#ffcc80']],
'опопонакс':['resin',['#ffe0b2','#ffb74d','#ef6c00']],
'амбра':['resin',['#ffe082','#ffb300','#ef6c00']],
'лабданум':['resin',['#d7a86e','#a1662f','#5d3a1a']],
'уд':['wood',['#6d4c41','#3e2723','#1b0000']],
'кожа':['leather',['#8d6e63','#4e342e','#3e2723']],
'сандал':['wood',['#d7ccc8','#a1887f','#5d4037']],
'пачули':['wood',['#8d6e63','#4e342e','#3e2723']],
'лист фиалки':['flower',['#b39ddb','#7e57c2','#4527a0']],
'розмарин':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'корень ириса':['flower',['#b39ddb','#5e35b1','#311b92']],
'олибанум':['resin',['#fff8e1','#ffe0b2','#ffcc80']],
'мирра':['resin',['#ffe0b2','#ffb74d','#ef6c00']],
'ваниль':['gourmand',['#fff8e1','#ffe0b2','#ffcc80']],
'кедр':['wood',['#a1887f','#5d4037','#3e2723']],
'чёрная вишня':['fruit',['#ef9a9a','#b71c1c','#7f0000']],
'мате':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'нероли':['flower',['#fff8e1','#ffcc80','#ef6c00']],
'мускатный шалфей':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'мандарин':['citrus',['#ffb347','#e2762a','#a85b1f']],
'грейпфрут':['citrus',['#ff9a8a','#e05a4f','#a63c34']],
'лимон':['citrus',['#fdf06e','#e8c93a','#a08a1e']],
'табак':['wood',['#a1887f','#5d4037','#3e2723']],
'папирус':['wood',['#fff8e1','#d7ccc8','#a1887f']],
'жасмин':['flower',['#ffffff','#f8bbd0','#f48fb1']],
'мускус':['musk',['#f8bbd0','#f48fb1','#ad1457']],
'кашемировое дерево':['wood',['#d7ccc8','#a1887f','#5d4037']],
'ветивер':['wood',['#a1887f','#6d4c41','#3e2723']],
'мох':['misc',['#a5d6a7','#2e7d32','#1b5e20']],
'чёрная смородина':['fruit',['#b39ddb','#4a148c','#311b92']],
'яблоко':['fruit',['#ff5252','#c62828','#2e7d32']],
'розовый перец':['spice',['#f48fb1','#c2185b','#880e4f']],
'ананас':['fruit',['#ffe082','#f9a825','#7cb342']],
'берёза':['wood',['#eceff1','#b0bec5','#78909c']],
'дубовый мох':['misc',['#a1887f','#6d4c41','#3e2723']],
'Ambroxan':['musk',['#fff8e1','#ffe0b2','#ffcc80']],
'базилик':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'перец тимут':['spice',['#a5d6a7','#2e7d32','#1b5e20']],
'древесные ноты':['wood',['#a1887f','#5d4037','#3e2723']],
'груша':['fruit',['#aed581','#7cb342','#33691e']],
'цветок апельсина':['flower',['#ffffff','#ffcc80','#ef6c00']],
'Джордживуд':['wood',['#a1887f','#5d4037','#3e2723']],
'Амброфикс':['musk',['#fff8e1','#ffe0b2','#ffcc80']],
'кардамон':['spice',['#a5d6a7','#2e7d32','#1b5e20']],
'имбирь':['spice',['#ffe0b2','#e0a96d','#8d6e63']],
'восточные ноты':['misc',['#ffe0b2','#ffb74d','#ef6c00']],
'мята':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'бензоин':['resin',['#ffe0b2','#ffb74d','#ef6c00']],
'мёд':['gourmand',['#ffe082','#ffb300','#ef6c00']],
'апельсин':['citrus',['#ffb74d','#e07b26','#a85a1c']],
'цитрон':['citrus',['#ffee58','#d9b826','#9c841c']],
'кориандр':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'абрикос':['fruit',['#ffcc80','#ef6c00','#e65100']],
'майская роза':['flower',['#f8bbd0','#ec407a','#ad1457']],
'семена моркови':['herb',['#ffe0b2','#ef6c00','#bf360c']],
'инжир':['fruit',['#b39ddb','#6a1b9a','#4a148c']],
'финики':['fruit',['#d7ccc8','#8d6e63','#4e342e']],
'амбретта':['musk',['#ffe082','#ffb300','#ef6c00']],
'маракуйя':['fruit',['#ce93d8','#8e24aa','#4a148c']],
'фруктовые ноты':['fruit',['#ffab91','#d84315','#bf360c']],
'шафран':['spice',['#ffab91','#e64a19','#bf360c']],
'турецкая роза':['flower',['#f8bbd0','#d81b60','#880e4f']],
'индонезийские пачули':['wood',['#6d4c41','#3e2723','#1b0000']],
'элеми':['resin',['#fff8e1','#ffe0b2','#ffcc80']],
'гваяк':['wood',['#8d6e63','#4e342e','#3e2723']],
'пеппервуд':['wood',['#a1887f','#5d4037','#3e2723']],
'лист табака':['wood',['#a1887f','#5d4037','#3e2723']],
'османтус':['flower',['#ffe0b2','#fb8c00','#e65100']],
'нагармота':['wood',['#d7ccc8','#8d6e63','#4e342e']],
'шалфей':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'мускатный орех':['spice',['#d7ccc8','#8d6e63','#4e342e']],
'красный перец':['spice',['#ef5350','#c62828','#7f0000']],
'кульфи':['gourmand',['#fff8e1','#ffe0b2','#ffcc80']],
'роза':['flower',['#f8bbd0','#e91e63','#ad1457']],
'мастиковое дерево':['wood',['#a5d6a7','#2e7d32','#1b5e20']],
'фисташки':['gourmand',['#aed581','#7cb342','#33691e']],
'тубероза':['flower',['#ffffff','#fff59d','#fbc02d']],
'иланг-иланг':['flower',['#fff59d','#fbc02d','#f57f17']],
'кокос':['gourmand',['#ffffff','#eceff1','#b0bec5']],
'паприка':['spice',['#ff7043','#d84315','#bf360c']],
'коньяк':['gourmand',['#d7a86e','#a1662f','#5d3a1a']],
'дуб':['wood',['#a1887f','#5d4037','#3e2723']],
'Гедион':['musk',['#ffe082','#ffb300','#ef6c00']],
'пралине':['gourmand',['#ffe0b2','#ffb74d','#ef6c00']],
'засахаренный миндаль':['gourmand',['#ffe0b2','#ffb74d','#ef6c00']],
'Iso E Super':['musk',['#eceff1','#b0bec5','#78909c']],
'плавник':['marine',['#b0bec5','#78909c','#455a64']],
'водоросли':['marine',['#a5d6a7','#2e7d32','#1b5e20']],
'семена сельдерея':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'жёлтый мандарин':['citrus',['#ffd54f','#e0a021','#a3771a']],
'полынь':['herb',['#cfd8dc','#78909c','#455a64']],
'можжевельник':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'лаванда':['flower',['#b39ddb','#7e57c2','#4527a0']],
'ирис':['flower',['#b39ddb','#5e35b1','#311b92']],
'мирт':['herb',['#a5d6a7','#2e7d32','#1b5e20']],
'жасмин самбак':['flower',['#ffffff','#f8bbd0','#f48fb1']],
'марокканский жасмин':['flower',['#ffffff','#f8bbd0','#f48fb1']],
'карамель':['gourmand',['#ffe0b2','#ffb74d','#ef6c00']],
'красные ягоды':['fruit',['#ef5350','#c62828','#8e0000']],
'песчаный ветивер':['wood',['#e0c9a6','#b08968','#7f5539']],
'замша':['leather',['#a1887f','#6d4c41','#3e2723']],
'Mystikal':['musk',['#b39ddb','#7e57c2','#4527a0']],
'душистый перец':['spice',['#bcaaa4','#6d4c41','#3e2723']],
'лемонграсс':['herb',['#d4e157','#7cb342','#33691e']],
'магнолия':['flower',['#ffffff','#f3e5f5','#ce93d8']],
'чай':['herb',['#aed581','#689f38','#33691e']],
'китайский жасмин':['flower',['#ffffff','#f8bbd0','#f48fb1']],
'пихтовый бальзам':['resin',['#c5e1a5','#558b2f','#33691e']],
'трюфель':['misc',['#8d6e63','#4e342e','#1b0000']],
'чёрная орхидея':['flower',['#ce93d8','#4a148c','#1a0033']],
'тёмный шоколад':['gourmand',['#8d6e63','#4e342e','#2b1a14']],
'бобы тонка':['gourmand',['#d7ccc8','#8d6e63','#4e342e']]
};
for(const [note,[motif,colors]] of Object.entries(NOTE_ART)) art[note]=M[motif](colors);
const fallback=()=>M.misc(['#ffe0b2','#ffb74d','#ef6c00']);
function groupsFor(raw){
 const lines=String(raw||'').split(/\r?\n/),levels=[['Верх:','Верхние ноты'],['Сердце:','Ноты сердца'],['База:','Базовые ноты']];
 const split=s=>s.replace(/[.。]\s*$/,'').split(',').map(s=>s.trim()).filter(Boolean);
 const groups=levels.map(([prefix,title])=>{const line=lines.find(s=>s.trim().startsWith(prefix));return {title,notes:line?split(line.trim().slice(prefix.length)):[]};}).filter(g=>g.notes.length);
 if(groups.length)return groups;
 const text=String(raw||'').trim();if(!text)return [];
 const body=text.includes(':')?text.slice(text.indexOf(':')+1):text;
 return [{title:'Ноты композиции',notes:split(body.replace(/\n/g,' '))}];
}
window.renderPyramid=function(p){
 const root=$('pyramid');root.replaceChildren();root.hidden=true;
 const groups=groupsFor(p.notes);if(!groups.length)return;
 root.setAttribute('aria-label',groups.length===1?'Иллюстрированные ноты композиции':'Визуальная пирамида нот');
 for(const group of groups){
  const tier=el('section',undefined,'tier');if(groups.length===1)tier.style.width='100%';
  const list=el('ul',undefined,'ingredients');tier.append(el('h4',group.title));
  for(const note of group.notes){
   const item=el('li',undefined,'ingredient'),markup=art[norm(note)]||fallback();
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   for(const [key,value] of Object.entries({viewBox:'0 0 64 64','aria-hidden':'true',fill:'none',stroke:'#daba80','stroke-width':'1.6','stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(key,value);
   svg.innerHTML=markup;item.append(svg);
   item.append(el('span',note.charAt(0).toUpperCase()+note.slice(1)));list.append(item);
  }
  tier.append(list);root.append(tier);
 }
 root.append(el('p',groups.length===1?'Без деления на уровни, как в исходном каталоге. Иллюстрации стилизованы; условные знаки не являются химическими формулами.':'Индивидуальные стилизованные иллюстрации нот. Условные знаки не являются химическими формулами.','pyramid-caption'));
 root.hidden=false;
};
})();
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const norm=s=>String(s||'').trim().toLowerCase().replace(/ё/g,'е');
const ART={
'трюфель':`<defs><radialGradient id='__ID__g' cx='38%' cy='30%' r='80%'><stop offset='0' stop-color='#74604f'/><stop offset='.5' stop-color='#3a2a20'/><stop offset='1' stop-color='#120905'/></radialGradient><filter id='__ID__f' x='-5%' y='-5%' width='110%' height='110%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='7' result='n'/><feDiffuseLighting in='n' lighting-color='#d2bca3' surfaceScale='2.4' result='l'><feDistantLight azimuth='225' elevation='55'/></feDiffuseLighting><feComposite in='l' in2='SourceGraphic' operator='in' result='lit'/><feBlend in='lit' in2='SourceGraphic' mode='multiply'/></filter></defs><ellipse cx='32' cy='53' rx='21' ry='3.2' fill='#000' opacity='.55'/><path d='M8 36c-1-7 3-13 9-16 3-5 10-7 15-5 4-3 11-1 14 3 5 1 9 6 9 11 3 4 3 10-1 14-3 6-10 9-17 8-4 3-11 3-15 0C12 49 8 43 8 36z' fill='url(#__ID__g)' filter='url(#__ID__f)' stroke='#8b715c' stroke-opacity='.4' stroke-width='.8'/><path d='M18 27l4-3 3 4-4 3zM30 20l4-2 3 4-4 3zM40 27l4 1-1 4-4-1zM22 40l4-1 2 4-4 2zM34 42l4 0 1 4-4 1zM47 38l3 1-1 3-3-1z' fill='#1a0f09' fill-opacity='.45' stroke='#a58b74' stroke-opacity='.35' stroke-width='.6'/><path d='M16 33q4-2 7 1M28 30q5 1 6 5M38 36q4 1 6-1' stroke='#0c0603' stroke-opacity='.55' stroke-width='1.1' fill='none' stroke-linecap='round'/><ellipse cx='23' cy='24' rx='8' ry='3.6' fill='#fff' opacity='.14' transform='rotate(-20 23 24)'/><ellipse cx='50' cy='52' rx='9' ry='5.5' fill='#3d2c21' stroke='#7a6350' stroke-width='.8'/><path d='M43 51q3-3 6-1t5-2M44 54q4-2 7 0t4-1M47 49q2 2 5 1' stroke='#efe3cf' stroke-opacity='.8' stroke-width='.9' fill='none' stroke-linecap='round'/>`,
'темный шоколад':`<defs><linearGradient id='__ID__' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#6a4333'/><stop offset='1' stop-color='#2a1710'/></linearGradient></defs><g transform='rotate(-10 32 32)'><rect x='10' y='12' width='36' height='32' rx='3' fill='url(#__ID__)' stroke='#9a6a52' stroke-opacity='.5'/><path d='M22 12v32M34 12v32M10 23h36M10 34h36' stroke='#150a06' stroke-width='1.6'/><path d='M12 14h8M24 14h8M36 14h8' stroke='#b98467' stroke-opacity='.5' stroke-width='1.2' stroke-linecap='round'/><path d='M40 48l12-3 3 9-14 3z' fill='url(#__ID__)' stroke='#9a6a52' stroke-opacity='.5'/></g>`,
'черная орхидея':`<defs><radialGradient id='__ID__' cx='50%' cy='35%' r='70%'><stop offset='0' stop-color='#8a4aa8'/><stop offset='.6' stop-color='#3a0f52'/><stop offset='1' stop-color='#12031c'/></radialGradient></defs><g fill='url(#__ID__)' stroke='#b784d0' stroke-opacity='.55' stroke-width='.8'><ellipse cx='32' cy='17' rx='7' ry='13'/><ellipse cx='32' cy='17' rx='7' ry='13' transform='rotate(120 32 32)'/><ellipse cx='32' cy='17' rx='7' ry='13' transform='rotate(240 32 32)'/><ellipse cx='32' cy='19' rx='10' ry='12' transform='rotate(70 32 32)'/><ellipse cx='32' cy='19' rx='10' ry='12' transform='rotate(-70 32 32)'/></g><ellipse cx='32' cy='39' rx='7' ry='8' fill='#6b2a8a' stroke='#c79ae0' stroke-opacity='.6' stroke-width='.8'/><path d='M29 36q3 3 6 0' stroke='#e3c2f0' stroke-opacity='.6' fill='none'/><circle cx='32' cy='30' r='3.5' fill='#d9b8e8' fill-opacity='.85'/>`
};
let n=0;
const make=(k,old)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 64 64');s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');s.setAttribute('stroke','none');s.setAttribute('class',((old&&old.getAttribute&&old.getAttribute('class'))||'')+' n59-override');const r=old&&old.getBoundingClientRect?old.getBoundingClientRect():null;const w=r&&r.width>0?r.width:64,h=r&&r.height>0?r.height:64;s.style.width=w+'px';s.style.height=h+'px';s.style.flex='none';s.innerHTML=ART[k].replace(/__ID__/g,'n59a'+(++n));return s;};
const patch=()=>{try{document.querySelectorAll('li.ingredient').forEach(li=>{const label=li.lastElementChild;if(!label)return;const k=norm(label.textContent);if(!ART[k])return;const first=li.firstElementChild;if(first&&first.classList.contains('n59-override'))return;const hasOld=first&&first!==label;const s=make(k,hasOld?first:null);if(hasOld)first.replaceWith(s);else li.prepend(s);});}catch(e){console.error(e);}};
let q=0;
const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;patch();});};
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',sched);
sched();
})();