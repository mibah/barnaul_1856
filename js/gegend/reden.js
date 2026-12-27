// Gespraeche der Gegend: b = Borisowka, l = Laptew Log, s = unterwegs auf der Landstrasse
import * as B from '../borisowka/reden.js';
import * as L from '../laptew/reden.js';
const A=['Annahme.','Предположение.'], OSM=['Länge der Straße nach der heutigen Karte: rund neun Kilometer.','Длина дороги по современной карте: около девяти километров.'], ZEIT=['Straßenlänge nach heutiger Karte, Gehzeit gerechnet.','Длина по современной карте, время рассчитано.'];
const U={
fuhr:['Fuhrmann','Возчик',{m:1,f:98},[
 ['Neun Kilometer von Dorf zu Dorf. Mit vollem Wagen ist das anderthalb Stunden, mit leerem eine, und mit Schwiegermutter eine Ewigkeit.','От деревни до деревни девять километров. С полным возом полтора часа, с пустым час, а с тёщей целая вечность.',...OSM],
 ['Den Weg finde ich im Schlaf. Das Pferd auch. Meistens schläft nur einer von uns.','Дорогу я во сне найду. Лошадь тоже. Обычно спит только один из нас.',...A],
 ['Links Wald, rechts Steppe. Verlaufen kann sich hier nur ein Beamter.','Слева бор, справа степь. Заблудиться тут может только начальство.','Die Landstraße läuft auf der heutigen Karte fast durchgehend am Waldrand entlang.','На современной карте тракт почти всё время идёт вдоль опушки.'],
 ['Nach Regen steht hier das Wasser. Nach Regen! Seit Juni warte ich darauf.','После дождя тут стоит вода. После дождя! С июня его жду.','Nur 240 bis 260 mm Niederschlag im Jahr: altlib.ru.','Всего 240–260 мм осадков в год: altlib.ru.']]],
0:['Bauer','Крестьянин',{m:1,f:104},[
 ['Zu Fuß sind es zwei Stunden. Mit dem Wagen eine. Zu Fuß schimpft wenigstens keiner, dass ich zu schnell fahre.','Пешком два часа. На телеге час. Зато пешком никто не ругается, что гоню.',...ZEIT],
 ['Siehst du den Pfosten? Der erste, der ihn aufstellte, hat die Schritte gezählt. Bis tausend. Dann hat ihn jemand gegrüßt.','Видишь столб? Кто первый его ставил, шаги считал. До тысячи. А потом с ним кто-то поздоровался.','Pfosten angenommen. Kilometer statt Werst: 1927 war die Umstellung auf das metrische Maß abgeschlossen, vniim.ru.','Столбы предположительны. Километры вместо вёрст: переход на метрическую систему завершён в 1927 году, vniim.ru.'],
 ['Zum Markt nach Laptew Log. Ein Huhn hin, zwei Neuigkeiten zurück.','На базар в Лаптев Лог. Туда курицу, обратно две новости.','Markt an Feiertagen und Wochenenden: altlib.ru.','Торговля по праздникам и выходным: altlib.ru.']]],
8:['Mädchen','Девочка',{f:235,n:'t'},[
 ['Ich zähle die Pfosten. Bei vier habe ich Hunger, bei fünf ist das Brot weg.','Я столбы считаю. На четвёртом хочу есть, на пятом хлеба уже нет.',...A],
 ['Im Wald riecht es nach Harz. Hier riecht es nach Staub. Zu Hause riecht es nach Suppe, also gehe ich nach Hause.','В бору пахнет смолой. Тут пылью. А дома щами, вот я и иду домой.',...A]]],
4:['Bäuerin','Крестьянка',{f:190},[
 ['Meine Schwester hat nach Laptew Log geheiratet. Neun Kilometer! Zum Glück hört man sie manchmal bis hierher.','Сестра замуж в Лаптев Лог вышла. Девять километров! Хорошо ещё, голос у неё досюда долетает.',...OSM],
 ['Barfuß bis zum Ortsrand, dann die Schuhe an. Die Sohlen zahlt einem ja keiner.','До околицы босиком, а там обуюсь. Подмётки-то никто не оплатит.',...A],
 ['Auf halbem Weg ist ein Brunnen. Da trinkt das Pferd, und wir reden. Das Pferd ist schneller fertig.','На полпути колодец. Лошадь пьёт, а мы разговариваем. Лошадь управляется быстрее.','Der Rastplatz ist angenommen.','Место отдыха предположительно.']]]
};
export const K={},LEUTE_RU={}; const ein=(vor,Q)=>{ for(const k in Q){ const [de,r,o,z]=Q[k],n=o.n==='j2'&&vor==='l'?'lj2':o.n; K[vor+k]={r:de,...o,...(n?{n}:{}),z:z.map(s=>s[4]?[s[0],s[2],s[4]]:[s[0],s[2]])}; LEUTE_RU[vor+k]=[r,z.map(s=>[s[1],s[3]])]; } }; ein('b',B.SAETZE); ein('l',L.SAETZE); ein('s',U);
export const NAMEN={...L.NAMEN,j2:B.NAMEN.j2,lj2:L.NAMEN.j2}, NAMEN_RU={...L.NAMEN_RU,j2:B.NAMEN_RU.j2,lj2:L.NAMEN_RU.j2}, GRUSS=B.GRUSS, ENDE=B.ENDE, reihe=-1, wache=-1;
// Wer hier steht, redet von hier
export const schluessel=(o,t)=>{ const z=o.z; if(z>1500&&z<6300&&K['s'+t]) return 's'+t; const a=z<3900?'b':'l'; return K[a+t]?a+t:(a==='b'?'l':'b')+t; };
