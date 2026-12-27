// Barnaul 1856: erfundene Worte auf belegtem Hintergrund. [Satz, Hintergrund, nur an diesem Ort oder 'nacht']
const ALT='altapress.ru';
export const K={ // Figurentyp -> Rolle, Namen, Stimme, Saetze
0:{r:'Hüttenarbeiter',m:1,f:105,z:[
 ['Zwölf Stunden dauert die Schicht. Auf den Gruben hieß es unter dem alten Katschka: eine Woche Tag, eine Woche Nacht, die dritte frei.','Schichtfolge ab 1785 auf den Gruben eingeführt ('+ALT+'). Ob sie 1856 noch galt, ist offen.'],
 ['Wir Meisterleute gelten als Soldaten. Wer fehlt oder trinkt, bekommt die Ruten.','Soldatenstatus und Prügelstrafen in den Altai-Werken: '+ALT+'.'],
 ['1793 hat das Hochwasser den Damm zerrissen. Mein Großvater erzählte davon, bis er starb.','Dammbruch vom 3. Mai 1793: Projekt Baikal.'],
 ['Polsunow hat hier seine Feuermaschine gebaut, vor neunzig Jahren. Ein Dampfkessel, wo alle anderen nur Wasserräder kannten!','Dampfmaschine von 1763 bis 1766: Projekt Baikal.'],
 ['Bei der Nachtschicht siehst du den Hof nur im Schein der Öfen.','Nachtschicht belegt, Stimmung erfunden.','nacht']]},
1:{r:'Bauer',m:1,f:98,z:[
 ['Erz und Kohle fahren, das ist unsere Pflicht. Wir sind dem Werk zugeschrieben, gefragt hat uns keiner.','Zugeschriebene Bauern lieferten das Erz ('+ALT+'). Die Pflicht endete mit der Reform von 1861.'],
 ['Der Pope hat es verlesen: Der Krieg ist aus. Friede mit dem Türken, dem Franzosen und dem Engländer.','Der Pariser Friede beendete den Krimkrieg am 30. März 1856.'],
 ['Man munkelt, der neue Zar will die Bauern frei machen. Ich glaube es, wenn ich es sehe.','Alexander II. regierte seit 1855. Die Befreiung kam 1861.'],
 ['Bald ist Heumahd. Dann hätte ich lieber die Sense in der Hand als die Zügel.','Bäuerlicher Jahreslauf, Annahme.'],
 ['Auf dem Markt nehme ich Salz und Eisen mit. Alles andere macht die Frau selbst.','Annahme.','markt']]},
2:{r:'Bergoffizier',m:1,f:112,z:[
 ['Im Winter geht unser Silber nach Petersburg. Dort scheidet man das Gold ab und prägt Münzen daraus.','Wintertransport und Scheidung: '+ALT+'.'],
 ['In guten Zeiten lieferten die Altai-Werke tausend Pud Silber im Jahr. Das sind sechzehn Tonnen.','Jahresmenge im 18. und frühen 19. Jh.: barnaul.org.'],
 ['Verzeihen Sie, ich muss zur Probe. Unser Liebhabertheater hat sogar ein eigenes Haus!','Von Semjonow-Tjan-Schanski für 1856/57 beschrieben.'],
 ['In Omsk marschiert man, hier liest man. Ich weiß, wo ich lieber diene.','Semjonow nannte Omsk „Sparta“ und Barnaul „Athen“.'],
 ['Die Säule sollte einundzwanzig Meter hoch werden. Gekommen sind vierzehn. So geht es hier mit vielem.','Entwurf und Ausführung: Projekt Baikal.','platz'],
 ['Sehen Sie die Glut? Davon leben wir alle, bis hinauf zum Zaren.','Die Werke gehörten seit 1747 dem Kabinett des Zaren.','halle']]},
3:{r:'Kaufmann',m:1,f:92,z:[
 ['Wer sein Gold hier schmelzen lässt, zahlt hundertsechzig Silberrubel je Pud. Unter der Hand, versteht sich.','Schmiergeld in der Mitte des 19. Jh., nach T. Soboleva ('+ALT+').'],
 ['Die Kirche mit dem grünen Dach hat der Kaufmann Purtow bezahlt. Darum heißt sie bei uns die Kaufmannskirche.','Odigitria-Kirche: nashipredki.com.'],
 ['Theater? Teufelszeug. Meine Gehilfen gehen da nicht hin, sonst sind sie ihre Stelle los.','Haltung Barnauler Kaufleute, eher für spätere Jahrzehnte bezeugt ('+ALT+').'],
 ['Die Herren vom Werk leben besser als ich und verdienen weniger. Rechnen Sie selbst.','Gehalt zwei- bis dreitausend Rubel, Ausgaben teils weit darüber: Semjonow, nach '+ALT+'.'],
 ['Treten Sie ein, unter den Bögen ist es kühl. Tee, Tuch, Eisenwaren, alles da.','Reisende lobten um 1848 die vollen Läden. Das Angebot im Einzelnen ist angenommen.','markt']]},
4:{r:'Priester',m:1,n:'p',f:84,z:[
 ['Friede sei mit dir. Die Kathedrale steht seit 1774. Davor beteten wir in einer hölzernen Kirche.','Weihe 1774 und Holzkirche: '+ALT+', Projekt Baikal.'],
 ['Oben auf dem Berg bauen wir dem Täufer eine Kirche. Nächstes Jahr soll sie geweiht werden, so Gott will.','Die Täuferkirche ist auf 1857 datiert: sobory.ru.'],
 ['1812 brannte die halbe Welt, auch wir hier. Seither fürchte ich jeden trockenen Sommer.','Großer Brand von 1812 in Barnaul: Projekt Baikal.'],
 ['Im August wird der Zar in Moskau gekrönt. Wir beten schon jetzt für ihn.','Krönung Alexanders II. am 26. August 1856 alten Stils.'],
 ['Sprich leise. Und nimm die Mütze ab, mein Sohn.','Annahme.','dom']]},
5:{r:'Arbeiterfrau',f:205,z:[
 ['Mein Mann hat diese Woche Nacht. Also sind die Kinder still, oder es setzt was.','Nachtschichten belegt, Szene erfunden.'],
 ['Alles hier ist aus Holz, die Häuser, die Zäune, sogar die Gehwege. Ein Funke, und das Viertel brennt.','Um 1850 waren nur 15 von 1.725 Häusern aus Stein: amic.ru. Die Gehwege sind angenommen.'],
 ['Der Garten macht uns satt. Vom Lohn allein würden wir es nicht.','Hofgärten auf den Grundstücken, Aussage angenommen.'],
 ['Im Frühjahr kommt die Ob über die Wiesen. Dann hoffen wir alle auf den Damm.','Frühjahrsfluten belegt, etwa 1793.'],
 ['Ich zünde eine Kerze an, dass der Rauch ihm nicht die Lunge nimmt.','Annahme.','dom']]},
6:{r:'Dienstmädchen',f:225,z:[
 ['Bei meiner Herrschaft liegen im Winter Apfelsinen auf dem Tisch. In Sibirien, denken Sie nur!','Orangen in Barnauler Beamtenhäusern: '+ALT+'.'],
 ['Die Gnädige lässt ihre Kleider in Paris nähen. Bis sie da sind, ist die Mode vorbei.','Pariser Kleider der Ingenieursfrauen: '+ALT+'. Der Spott ist erfunden.'],
 ['Morgen ist Ausflug mit Picknick am Fluss. Ich trage die Körbe, die anderen tragen Hüte.','Sommerpicknicks beschrieb Lucy Atkinson 1848/49 (Kosulin 2024).'],
 ['Beim Gerngross soll sogar die Wäsche nach Paris reisen. Aber von mir haben Sie das nicht.','Pressebericht über das Haus des Bergchefs, nach '+ALT+'. Datum unklar.']]},
7:{r:'Marktfrau',f:190,z:[
 ['Frische Eier, Honig, Milch! Die Damen feilschen am schlimmsten.','Annahme.'],
 ['Vor ein paar Jahren war ein Engländer hier, der hat unsere Läden gelobt. Gekauft hat er wenig.','Thomas Atkinson besuchte Barnaul 1848/49 (Kosulin 2024). Der Nachsatz ist erfunden.'],
 ['Hier stehen mehr Ohren als Fuhrwerke. Was morgens einer flüstert, weiß abends die ganze Stadt.','Dostojewski nannte Barnaul eine geschäftige Stadt voller Klatsch (Kosulin 2024).'],
 ['Fisch aus der Ob, heute Nacht gefangen! Wenn er dich ansieht, ist er frisch.','Annahme.','markt']]},
8:{r:'Frau eines Bergingenieurs',n:'d',f:215,z:[
 ['Haben Sie gehört? Anfang Juni war ein Unteroffizier aus Semipalatinsk hier, ein gewisser Dostojewski. Früher schrieb er Romane, dann trug er Ketten.','Dostojewski war zwischen dem 1. und 6. Juni 1856 zweimal in Barnaul (Zeitschrift KAK 2021).'],
 ['Er wollte nach Kusnezk, zu einer Witwe. Ohne Erlaubnis! Ist das nicht wie in einem Buch?','Reise nach Kusnezk ohne Wissen der Vorgesetzten: '+ALT+'. Dort lebte Marija Issajewa, die er 1857 heiratete.'],
 ['Ein Reisender schrieb, Barnaul sei ein reines Eckchen von Petersburg. Bis auf den Staub, möchte ich hinzufügen.','Pawel Nebolsin, 1845 (Kosulin 2024). Der Nachsatz ist erfunden.'],
 ['Kommen Sie im Winter wieder. Dann gibt es Bälle, Konzerte und hübsche Schlitten.','Beschrieben von Ledebour 1826 und Lucy Atkinson 1848/49 (Kosulin 2024).']]},
9:{r:'Lehrer der Bergschule',m:1,f:118,z:[
 ['Humboldt war 1829 hier, ganze zwei Tage. Wir reden heute noch davon.','Besuch 1829: Kosulin 2024.'],
 ['Besuchen Sie unser Museum. Frolow und Doktor Gebler haben es 1823 gegründet. Gebler fehlt uns, er starb vor sechs Jahren.','Gründung 1823, Geblers Tod am 9. März 1850: barnaul.org.'],
 ['Unsere Architekten lernten in Petersburg. Deshalb steht hier ein Säulengang mitten in Sibirien.','Molchanow und Popow: Projekt Baikal, amic.ru.'],
 ['Achten Sie auf den Granit der Säule. Er kam auf Flößen über Tscharysch und Ob.','Transport der zwölf Blöcke: en.wikipedia.org, Demidovsky Pillar.','platz']]},
10:{r:'Junge',m:1,n:'j',f:270,k:1,z:[
 ['Im Winter bauen sie auf dem Platz einen riesigen Rutschberg! Und eine Eisbahn!','Winterfeste auf dem Demidow-Platz: culture.ru.'],
 ['Ich werde Schmelzer wie mein Vater. Gefragt hat mich keiner.','Söhne der Werksleute wurden in der Regel selbst Werksleute. Szene erfunden.'],
 ['Auf den Damm dürfen wir nicht. Aber da sind die besten Fische.','Annahme.'],
 ['Hast du die Glocke der Kathedrale gehört? Ich wollte schon immer mal am Seil ziehen.','Annahme. Mit L kannst du sie läuten.']]},
11:{r:'Schmelzer',m:1,f:100,z:[
 ['Bleib hinter der Rinne! Das Blei verzeiht nichts.','Arbeit am Ofen, Annahme.'],
 ['Das Wasserrad treibt die Bälge. Steht das Rad, stirbt das Feuer.','Wasserkraft für Öfen und Sägewerk: Projekt Baikal.'],
 ['Dreizehn Öfen hat das Werk. Vierhundertfünfzig Pud Silber holen wir heraus, und mir bleibt der Husten.','Öfen und Menge: barnaul.org, „Legenden über Barnaul“.'],
 ['Erst fließt das Blei, dann bleibt das Silber zurück. Wer das einmal gesehen hat, vergisst es nicht.','Übliches Verfahren der Zeit.']]},
12:{r:'Wachsoldat',m:1,f:96,z:[
 ['Weitergehen. Hier wird Silber bewacht, keine Fragen beantwortet.','Annahme.'],
 ['Das Silber bleibt unter Schloss, bis der Winterweg trägt. Dann geht es nach Petersburg.','Wintertransport: '+ALT+'.'],
 ['Der Krieg ist vorbei, und ich habe keinen einzigen Franzosen gesehen. Nur Mücken.','Friede von Paris, März 1856. Der Rest ist erfunden.'],
 ['Nach Einbruch der Dunkelheit hat hier keiner etwas zu suchen. Auch Sie nicht.','Annahme.','nacht']]},
fuhr:{r:'Fuhrmann',m:1,f:94,z:[
 ['Brr, ruhig! Seit Tagen fahre ich, und der Weg wird nicht besser.','Fuhrdienste der Bauern belegt, Szene erfunden.'],
 ['Der bunte Bogen über dem Pferd heißt Duga. Ohne Duga fährt bei uns keiner.','Russische Anspannung.'],
 ['Holzkohle frisst das Werk wie ein Wolf. Darum steht es hier am Kiefernwald und nicht bei den Gruben.','Standortwahl wegen des Holzes: Stadtführer Barnaul.'],
 ['Den Sack und die Fuhre gebe ich ab, dann geht es heim ins Dorf. Vor der Heumahd muss ich zurück sein.','Annahme.']]}
};
export const NAMEN={m:['Jegor Lukitsch','Stepan Iljitsch','Fjodor Kusmitsch','Prochor Sawwitsch','Iwan Trofimowitsch','Matwej Jegorowitsch','Nikita Petrowitsch','Semjon Fomitsch','Afanassi Iwanowitsch','Grigori Maximowitsch','Timofej Andrejewitsch','Pawel Nikititsch'], f:['Praskowja','Agafja','Marfa','Awdotja','Fjokla','Ustinja','Matrjona','Anna','Darja','Wassilissa'], d:['Jelisaweta Karlowna','Warwara Alexejewna','Olga Petrowna','Sofja Andrejewna'], j:['Mischka','Wanja','Petka','Aljoscha'], p:['Vater Ioann','Vater Wassili','Vater Nikolai']};
export const GRUSS={morgen:['Доброе утро!','Guten Morgen!'],tag:['Здравствуйте!','Seid gegrüßt!'],abend:['Добрый вечер!','Guten Abend!'],nacht:['Поздно уже!','Spät ist es schon!'],wache:['Кто идёт?','Wer da?'],wieder:['Опять вы?','Ihr schon wieder?']};
export const ENDE=[['С Богом!','Geht mit Gott!'],['Прощайте!','Lebt wohl!'],['Мне пора.','Ich muss los.']];
export const reihe=8, wache=12;      // 8 erzaehlt der Reihe nach, 12 ruft nachts an
