// Zweisprachigkeit: der deutsche Text ist zugleich der Schluessel
const RU={
'Barnaul 1856':'Барнаул 1856',
'Die Stadt des sibirischen Silbers im Juni 1856, im Maßstab 1:1 nach dem Stadtplan von 1826.':'Город сибирского серебра в июне 1856 года, в масштабе 1:1 по плану 1826 года.',
'Höfe, Hütte, Teich, Kirchen und der Hafen an der Ob.':'дворов, завод, пруд, церкви и пристань на Оби.',
'Die Stadt wird gebaut':'Город строится','Loslaufen':'Начать прогулку','Weiterlaufen':'Продолжить','Bereit':'Готово','Es geht los':'Начинаем',
'Tastatur läuft':'Клавиатура — идти','W A S D oder Pfeiltasten':'W A S D или стрелки','Maus schaut':'Мышь — смотреть','nur für die Blickrichtung':'только направление взгляда',
'Leer':'Пробел','rennen':'бежать','springen':'прыгать','ducken':'пригнуться','Leute ansprechen':'поговорить','Ort erklären':'рассказ о месте','Karte und Reisen':'карта и переходы','Tageszeit':'время суток','fliegen':'летать','Glocken läuten':'звонить в колокола','Grafikstufe':'качество графики','Ton an, aus':'звук вкл., выкл.','Anzeige weg':'скрыть подсказки','Pause':'пауза',
'Was ist belegt? Quellen und Dank':'Что здесь достоверно? Источники',
'laufen':'идти','Springen':'Прыжок','Hoch':'Вверх','Runter':'Вниз','Rennen':'Бег','Fliegen':'Полёт','Menü':'Меню','Plan':'План','Zeit':'Время',
'Links ziehen':'Слева: вести','laufen, weit nach vorn ziehen: rennen':'идти, а дальше вперёд — бежать','Rechts wischen':'Справа: смахивать','umschauen':'осматриваться','Knöpfe':'Кнопки','springen, rennen, fliegen, dazu Plan und Tageszeit':'прыжок, бег, полёт, план и время суток','Antippen':'Нажать','Leute ansprechen und Orte erklären lassen':'поговорить с людьми, узнать о месте','Quer halten zeigt mehr von der Stadt.':'Если повернуть телефон, видно больше города.','Fliegen: Stick lenkt, Knöpfe für hoch und runter':'Полёт: стик направляет, кнопки — вверх и вниз','ansprechen':'заговорить','Karte':'карта',
'Stadtplan':'План города','Pfeiltasten wählen, Enter reist, M schließt.':'Стрелки — выбор, Enter — перейти, M — закрыть.','Zurück in die Stadt':'Вернуться в город',
'früher Morgen':'раннее утро','Vormittag':'утро','Mittag':'полдень','Abend':'вечер','Sonnenuntergang':'закат','helle Nacht':'светлая ночь',
'Grafik: niedrig':'Графика: низкая','Grafik: mittel':'Графика: средняя','Grafik: hoch':'Графика: высокая',
'Maus frei bewegen: am Bildrand dreht sich der Blick weiter':'Двигайте мышь: у края экрана взгляд поворачивается дальше',
'Fliegen: Leertaste hoch, C runter, F beendet':'Полёт: пробел — вверх, C — вниз, F — закончить','Zu Fuß':'Пешком','Ton an':'Звук включён','Ton aus':'Звук выключен','Glocken der Kathedrale':'Колокола собора',
'Bilder werden geladen':'Загружаются изображения','Gelände wird geformt':'Создаётся рельеф','Grundstücke werden vermessen':'Размечаются усадьбы','Hütte, Kirchen und Platz entstehen':'Строятся завод, церкви и площадь','Höfe werden gebaut':'дворов строится','Birken und Kiefern wachsen':'Растут берёзы и сосны','Die Stadt erwacht':'Город просыпается',
'Die Szene konnte nicht starten: ':'Не удалось запустить сцену: ','. Sie braucht einen Browser mit WebGL 2.':'. Нужен браузер с поддержкой WebGL 2.',
'weiter zuhören':'слушать дальше','verabschieden':'попрощаться','Worte erfunden. Hintergrund: ':'Слова вымышлены. Основа: ',
'belegt':'достоверно','teils belegt':'частично достоверно','angenommen':'предположение',
'Hüttenteich':'Заводской пруд','Ob':'Обь','Barnaulka':'р. Барнаулка','N':'С'};
let L='de'; try{ L=localStorage.getItem('barnaul.sprache')||((navigator.language||'').toLowerCase().startsWith('ru')?'ru':'de'); }catch{}
if(L!=='ru') L='de';
export const ru=()=>L==='ru';
export const t=s=>L==='ru'?(RU[s]??s):s;
export const zahl=n=>n.toLocaleString(L==='ru'?'ru-RU':'de-DE');
// feste Texte der Seite: jeder Textknoten merkt sich seine deutsche Fassung
const knoten=[]; const sammeln=e=>{ const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT); while(w.nextNode()){ const n=w.currentNode,s=n.data.trim().replace(/\s+/g,' '); if(RU[s]!==undefined&&s!=='N') knoten.push([n,s,n.data.match(/^\s*/)[0],n.data.match(/\s*$/)[0]]); } };
export function seite(){ document.documentElement.lang=L; document.title=t('Barnaul 1856'); for(const [n,s,a,b] of knoten) n.data=a+t(s)+b; document.querySelectorAll('#sprache button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L)); }
export function anfang(wechsel){ for(const s of ['#start','#tasten','#karte','#touch']) sammeln(document.querySelector(s)); seite(); document.querySelectorAll('#sprache button').forEach(b=>b.onclick=()=>{ if(b.dataset.l===L) return; L=b.dataset.l; try{ localStorage.setItem('barnaul.sprache',L); }catch{} seite(); wechsel(); if(!document.getElementById('weiter').disabled&&!b.matches(':focus-visible')) document.getElementById('weiter').focus({preventScroll:true}); }); }
export const fehlt=()=>{ const r=[]; for(const k in RU) if(!RU[k]) r.push(k); return r; };
