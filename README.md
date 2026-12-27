<div align="center">

# Barnaul, Borisowka, Laptew Log

*Барнаулъ · Борисовка · Лаптев Лог*

**Spaziergänge durch Stadt und Land im sibirischen Altai**

### [▶ Im Browser loslaufen](https://mibah.github.io/barnaul_1856/)

![Ortswahl am Start](docs/wahl.jpg)

</div>

Begehbare historische 3D-Welten, auf Deutsch und Russisch, ganz ohne Installation. Am Anfang wählst du den Ort:

| Ort | Was dich erwartet |
|---|---|
| [**Barnaul 1856**](https://mibah.github.io/barnaul_1856/#barnaul) | Die Stadt des sibirischen Silbers im Maßstab 1:1 nach dem Stadtplan von 1826: rund 1.600 Höfe, Silberhütte, Hüttenteich, Kirchen und der Hafen an der Ob |
| [**Borisowka 1928**](https://mibah.github.io/barnaul_1856/#borisowka) | Ein Steppendorf am Kiefernwald: 33 Höfe, Weizen, Windmühle |
| [**Laptew Log 1928**](https://mibah.github.io/barnaul_1856/#laptew) | Das große Nachbardorf am Markttag: 810 Höfe, Kirche, Schule, Mühlen |

Die beiden Dörfer liegen in derselben Landschaft, im echten Abstand: rund neun Kilometer Landstraße, zu Fuß oder zu Pferd.

## Auf dem Land

| | |
|:---:|:---:|
| ![Borisowka](docs/borisowka.jpg)<br>Die Dorfstraße in Borisowka | ![Windmühle](docs/windmuehle.jpg)<br>Bockwindmühle |
| ![Bauernstube](docs/bauernstube.jpg)<br>In der Bauernstube | ![Markt](docs/markt.jpg)<br>Markttag in Laptew Log |
| ![Dorfkirche](docs/dorfkirche.jpg)<br>Die Dorfkirche | ![Dampfmühle](docs/dampfmuehle.jpg)<br>Die Dampfmühle |

![Landkarte von Laptew Log](docs/karte-laptew.jpg)

## In der Stadt

| | |
|:---:|:---:|
| ![Silberhütte](docs/huette.jpg)<br>Die Silberhütte | ![Schmelzhalle](docs/schmelzhalle.jpg)<br>In der Schmelzhalle |
| ![Kathedrale](docs/kathedrale.jpg)<br>Kathedrale St. Peter und Paul | ![Ikonostase](docs/ikonostase.jpg)<br>Im Inneren der Kathedrale |
| ![Handelsplatz](docs/handelsplatz.jpg)<br>Der Handelsplatz | ![Tobolskaja-Straße](docs/tobolskaja.jpg)<br>Große Tobolskaja-Straße |

## Was es zu tun gibt

- **Erkunden:** zu Fuß, rennend, fliegend oder auf den Dörfern zu Pferd
- **Leute ansprechen:** Die Bewohner erzählen aus ihrem Alltag
- **Orte verstehen:** Stationen mit Erklärung und Angabe, was *belegt*, *teils belegt* oder *angenommen* ist
- **Tageszeit wechseln**, Glocken läuten, per Karte reisen

![Stadtplan von Barnaul](docs/karte.jpg)

## Steuerung

| Taste | Aktion | Taste | Aktion |
|---|---|---|---|
| `W` `A` `S` `D` / Pfeile | laufen | `R` | Leute ansprechen |
| Maus | umschauen | `E` | Ort erklären |
| `Shift` | rennen | `M` | Karte und Reisen |
| `Leertaste` | springen | `T` | Tageszeit |
| `C` | ducken | `L` | Glocken läuten |
| `F` | fliegen | `G` | Grafikstufe |
| `Q` | von allein weiterlaufen | `X` | auf- und absteigen (Dörfer) |
| `N` | Ton an/aus | `H` | Anzeige ausblenden |
| `Esc` | Pause | | |

Am Handy: links ziehen zum Laufen (weit nach vorn: rennen), rechts wischen zum Umschauen. Knöpfe für Springen, Rennen und Fliegen, dazu Plan und Tageszeit. Leute und Orte durch Antippen. Quer halten zeigt mehr von der Stadt.

## Lokal starten

Es gibt keinen Build-Schritt. Ein beliebiger Webserver genügt (`file://` reicht nicht):

```bash
git clone https://github.com/mibah/barnaul_1856.git
cd barnaul_1856
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Benötigt werden WebGL 2 und eine Internetverbindung, da Bibliotheken und Schriften von CDNs kommen.

## Aufbau

```
index.html   Oberfläche und Einstieg
js/          gemeinsamer Code und Barnaul
js/gegend/   die Landschaft mit beiden Dörfern
js/borisowka/, js/laptew/   die einzelnen Dörfer
tex/         Texturen
snd/         Tonaufnahmen
docs/        Bilder für diese README
```

## Wie echt ist das?

- **Barnaul:** Belegt sind Straßennetz, Plätze, Teich, Damm, Flusslauf und die Lage der Hauptbauten. Höhen, Farben und Innenräume sind geschätzt.
- **Dörfer:** Belegt sind vor allem Hof- und Einwohnerzahlen. Straßen und Waldrand folgen der heutigen Karte. Häuser, Höfe und Plätze sind größtenteils geschätzt.

Personen und Gespräche sind erfunden. Kein Historiker hat die Szenen geprüft; als wissenschaftliche Quelle taugen sie nicht. Die vollständigen Quellen stehen im Spiel unter *„Was ist belegt? Quellen und Dank“*.

Grundriss der Dörfer: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Lizenz ODbL.

## Dank

Vorbild ist [„Savona, 1525“ von mirkodandrea](https://mirkodandrea.github.io/savona-1525/) (Code MIT, Inhalte CC BY 4.0). Von dort stammen Grundtexturen, Laubbilder und Tonaufnahmen, hier umgearbeitet. Ursprünge: Poly Haven und ambientCG (CC0), Schritte von Fantozzi und Kenney (CC0), Wind von IgnasD (CC0), Glocken von Cles, Aufnahme Cirolini P. (CC0).

Gebaut mit [three.js](https://threejs.org/), [postprocessing](https://github.com/pmndrs/postprocessing) und [N8AO](https://github.com/N8python/n8ao).
