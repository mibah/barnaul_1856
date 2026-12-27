// Texte zu den Orten. Stand: belegt / teils belegt / angenommen
import {ORTE_RU,QUELLEN_RU} from './russisch.js';
import {ru} from './sprache.js';
// Text eines Ortes in der gewaehlten Sprache
export const ortText=o=>ru()?{t:ORTE_RU[o.id][0],r:'',txt:ORTE_RU[o.id][1],q:ORTE_RU[o.id][2]}:o;
export const quellenText=()=>ru()?QUELLEN_RU:quellen;
export const orte=O=>[
 {id:'platz',t:'Demidow-Platz',r:'Демидовская площадь',x:-12,z:44,g:2.86,n:.10,m:[0,0],w:26,s:'belegt',txt:'Mitte der Bergstadt. Die 14 Meter hohe Säule aus grauem Granit feiert hundert Jahre Bergbau im Altai. Der Grundstein lag 1825, fertig war sie 1839. Westlich steht das Hospital, östlich die Kirche des Dmitri von Rostow, dahinter die Bergschule.',q:'Lage: Stadtplan 1826. Säule und Schule: Postkarte um 1900. Die genaue Stellung von Hospital und Kirche folgt einer Zeichnung des Ensembles.'},
 {id:'huette',t:'Silberhütte, Hof',r:'Сереброплавильный завод',x:92,z:372,g:-1.95,n:.06,m:[32,310],w:0,s:'belegt',txt:'Das größte Silberwerk Russlands. Es wurde 1739 als Kupferhütte der Demidows gegründet und gehörte seit 1747 dem Kabinett der Zaren. Die lange weiße Front mit drei Giebelbauten steht direkt hinter dem Damm.',q:'Lithografie um 1850 und Panoramafoto des 19. Jh. Grundriss: Plan 1826.'},
 {id:'halle',t:'In der Schmelzhalle',r:'Первая плавильная фабрика',x:0,z:0,rel:'f1',g:-1.98,n:.04,w:0,s:'teils belegt',txt:'Hier wird Silber vom Blei getrennt. Außen folgt die Halle den Fotos. Innen ist sie eine Annahme nach üblichen Hütten jener Zeit: sechs Schachtöfen, Blasebälge und Vorherde. Verbaut waren in Barnaul insgesamt mehr Öfen.',q:'Fassade: Panoramafoto. Innenraum: Annahme.'},
 {id:'dom',t:'Kathedrale St. Peter und Paul',r:'Петропавловский собор',x:0,z:0,rel:'domv',g:1.95,n:.17,w:0,s:'belegt',txt:'1771 bis 1774 in Stein gebaut, das erste steinerne Gotteshaus der Stadt. In den 1930er Jahren wurde sie abgerissen. Der Turm mit dem hohen Zeltdach und die dunkle Zwiebelkuppel stehen so auf alten Fotos. Die Tür ist offen.',q:'Außen: Foto des 19. Jh. (Barnaul-old-002). Maße geschätzt.'},
 {id:'dominnen',t:'In der Kathedrale',r:'Иконостас',x:0,z:0,rel:'domi',g:1.571,n:.06,w:0,s:'angenommen',txt:'Vom Innenraum fand sich kein Bild. Ikonostase, Leuchter und Farben folgen dem, was in sibirischen Kirchen dieser Zeit üblich war.',q:'Annahme.'},
 {id:'damm',t:'Damm und Hüttenteich',r:'Плотина и заводской пруд',x:-33,z:352,g:-1.2,n:-.02,m:[-33,380],w:0,s:'belegt',txt:'Ein Erddamm staut die Barnaulka und treibt über Wasserräder Blasebälge und Hämmer an. Er war etwa 500 Meter lang und oben 26 Meter breit. 1793 brach er bei Hochwasser, danach wurde er verstärkt.',q:'Maße: Projekt Baikal. Die Baumreihe zeigt die Lithografie um 1850.'},
 {id:'markt',t:'Handelsplatz',r:'Торговая площадь',x:662,z:352,g:1.9,n:.03,m:[700,370],w:60,s:'teils belegt',txt:'Kaufhof, Buden und Bauernwagen. Der Reisende Atkinson lobte um 1848 die gut gefüllten Läden. Östlich ragt die Kirche der Gottesmutter Odigitria auf, die „Kaufmannskirche“ von 1815 mit grünem Dach.',q:'Lage der Buden: Plan 1826. Kirche: Foto um 1885. Form des Kaufhofs angenommen.'},
 {id:'odig',t:'Odigitria-Kirche',r:'Богородице-Одигитриевская церковь',x:806,z:330,g:2.45,n:.22,m:[852,284],w:36,s:'belegt',txt:'Zweistöckig, gebaut von 1795 bis 1815 mit Geld des Kaufmanns Iwan Purtow. Ihr Turm war neben der Kathedrale das Wahrzeichen der Unterstadt.',q:'nashipredki.com, Foto um 1885.'},
 {id:'ob',t:'Anleger an der Ob',r:'Пристань на Оби',x:1326,z:320,g:.95,n:0,m:[1348,346],w:50,s:'teils belegt',txt:'Über Tscharysch und Ob kamen Erz und Stein auf Flößen und Kähnen in die Stadt, auch der Granit der Demidow-Säule.',q:'Uferlinie: Plan 1826. Anleger und Kähne angenommen.'},
 {id:'berg',t:'Berg mit Täuferkirche',r:'Предтеченская церковь, кладбище',x:300,z:985,g:.72,n:.10,m:[345,1029],w:40,s:'teils belegt',txt:'Hoch über Werk und Stadt liegt der Friedhof. Die Kirche Johannes des Täufers wird 1857 fertig, deshalb steht sie hier noch im Gerüst.',q:'Friedhof: Plan 1826. Baujahr: sobory.ru. Zustand 1856 daraus gefolgert.'},
 {id:'blick',t:'Aussicht über das Werk',r:'Вид с горы',x:268,z:866,g:3.42,n:-.13,m:[268,866],w:30,s:'belegt',txt:'Ungefähr von hier zeichnete der Lithograf um 1850 die Stadt: links der Teich, davor die weißen Hallen, dahinter Hospital, Säule und das Meer aus Holzhäusern.',q:'Lithografie um 1850 (Barnaul1850.jpg).'},
 {id:'tobol',t:'Große Tobolskaja-Straße',r:'Большая Тобольская улица',x:566,z:202,g:1.57,n:.02,m:[620,203],w:40,s:'belegt',txt:'Die älteste Straße der Stadt, zuerst Rjapossowskaja genannt. Sie führt vom Werk zur Ob und wird später zur Straße der Kaufleute. Die einzelnen Häuser sind typische Bauten, keine Porträts.',q:'barnaul.org, Plan 1826.'},
];
const quellen=`
<h3>Was ist echt, was ist geschätzt?</h3>
<p><b>Belegt</b> sind Straßennetz, Plätze, Teich, Damm, Flusslauf und Lage der Hauptbauten. Sie stammen aus dem Stadtplan von 1826 mit seinem Maßstabsbalken. Fassaden von Hütte, Schule, Säule und Kirchen folgen alten Bildern.</p>
<p><b>Geschätzt</b> sind Gebäudehöhen, Geländehöhen, Farben und Innenräume. Die Holzhäuser sind typische Bauten auf den Blöcken des Plans. Um 1850 zählte die Stadt 1.725 Häuser, nur 15 davon aus Stein.</p>
<p>Kein Historiker hat die Szene geprüft. Als wissenschaftliche Quelle taugt sie nicht.</p>
<h3>Quellen</h3>
<ul>
<li>Stadtplan 1826, Lithografie um 1850, Fotos und Plan 1895: <a href="https://commons.wikimedia.org/wiki/Category:History_of_Barnaul" target="_blank" rel="noopener">Wikimedia Commons</a></li>
<li>Stadtgeschichte, Maße des Damms, Straßenbreiten: <a href="https://projectbaikal.com/index.php/pb/article/download/1357/1340" target="_blank" rel="noopener">Projekt Baikal</a></li>
<li>Bauten der Hütte: <a href="https://projectbaikal.com/index.php/pb/article/download/1284/1274/1577" target="_blank" rel="noopener">Projekt Baikal, Hüttengelände</a></li>
<li>Berichte der Reisenden: <a href="https://journals-altspu.ru/vestnik/article/download/2385/2088/9953" target="_blank" rel="noopener">Kosulin 2024</a></li>
<li>Straßennamen: <a href="https://barnaul.org/en/gorod/tourism/old-town-streets" target="_blank" rel="noopener">barnaul.org</a>, <a href="https://www.amic.ru/news/v-barnaule-ne-uvlekayutsya-pereimenovaniem-ulic-i-ploschadey-253329" target="_blank" rel="noopener">amic.ru</a></li>
<li>Häuserzahl: <a href="https://www.amic.ru/news/barnaul/kak-ros-i-zastraivalsya-barnaul-istoriya-i-infografika-396556" target="_blank" rel="noopener">amic.ru</a></li>
</ul>
<h3>Gespräche mit den Leuten</h3>
<p>Personen und Worte sind erfunden. Worauf eine Aussage beruht, steht jeweils darunter. Benutzt wurden zusätzlich:</p>
<ul>
<li><a href="https://altapress.ru/story/kak-zhili-samie-izvestnie-gornie-inzheneri-i-kem-stali-ih-potomki-92998" target="_blank" rel="noopener">Schichten, Soldatenstatus, Silbertransport</a></li>
<li><a href="https://altapress.ru/story/udarov-rozgami-kak-gornozavodskih-rabochih-na-altae-shtrafovali-za-proguli-pyanstvo-i-shum-347576" target="_blank" rel="noopener">Strafen für Werksarbeiter</a></li>
<li><a href="https://altapress.ru/story/kak-brali-vzyatki-i-nazhivalis-altayskie-chinovniki-i-gornie-inzheneri-do-revolyutsii-128754" target="_blank" rel="noopener">Luxus und Bestechung</a></li>
<li><a href="https://altapress.ru/story/semenov-tjan-shanskij-194479" target="_blank" rel="noopener">Semjonow-Tjan-Schanski über Barnaul</a></li>
<li><a href="https://www.zhurmir.ru/sites/zhurmir/files/pdf/kak-2021-4-2-5.pdf" target="_blank" rel="noopener">Dostojewskis Besuche 1856</a></li>
<li><a href="https://barnaul.org/upload/medialibrary/cd6/legendy.pdf" target="_blank" rel="noopener">Öfen und Silbermengen</a></li>
</ul>
<h3>Technik und Dank</h3>
<p>Vorbild ist <a href="https://mirkodandrea.github.io/savona-1525/" target="_blank" rel="noopener">„Savona, 1525“ von mirkodandrea</a> (Code MIT, Inhalte CC BY 4.0). Von dort stammen Grundtexturen, Laubbilder und Tonaufnahmen, hier umgearbeitet. Ursprünge: Poly Haven und ambientCG (CC0), Schritte von Fantozzi und Kenney (CC0), Wind von IgnasD (CC0), Glocken von Cles, Aufnahme Cirolini P. (CC0). Gebaut mit three.js, postprocessing und N8AO.</p>`;
