<div align="center">

# Barnaul 1856

*Барнаулъ, горный городъ*

**Ein Spaziergang durch die Stadt des sibirischen Silbers, im Juni 1856**

### [▶ Im Browser loslaufen](https://mibah.github.io/barnaul_1856/)

![Startbildschirm mit Blick auf den Demidow-Platz](docs/start.jpg)

</div>

Eine begehbare 3D-Rekonstruktion im Maßstab 1:1 nach dem Stadtplan von 1826: rund 1.600 Höfe, die Silberhütte, der Hüttenteich, Kirchen, Märkte und der Hafen an der Ob. Auf Deutsch und Russisch, ganz ohne Installation.

## Eindrücke

| | |
|:---:|:---:|
| ![Silberhütte](docs/huette.jpg)<br>Die Silberhütte | ![Schmelzhalle](docs/schmelzhalle.jpg)<br>In der Schmelzhalle |
| ![Kathedrale](docs/kathedrale.jpg)<br>Kathedrale St. Peter und Paul | ![Ikonostase](docs/ikonostase.jpg)<br>Im Inneren der Kathedrale |
| ![Handelsplatz](docs/handelsplatz.jpg)<br>Der Handelsplatz | ![Tobolskaja-Straße](docs/tobolskaja.jpg)<br>Große Tobolskaja-Straße |

## Was es zu tun gibt

- **Erkunden:** zu Fuß, rennend oder fliegend
- **Leute ansprechen:** Hüttenarbeiter, Bauern, Offiziere, Kaufleute und andere erzählen aus ihrem Alltag
- **Orte verstehen:** zwölf Stationen mit Erklärung und Angabe, was *belegt*, *teils belegt* oder *angenommen* ist
- **Tageszeit wechseln**, Glocken läuten, per Karte reisen

![Stadtplan mit den zwölf Stationen](docs/karte.jpg)

## Steuerung

| Taste | Aktion | Taste | Aktion |
|---|---|---|---|
| `W` `A` `S` `D` / Pfeile | laufen | `R` | Leute ansprechen |
| Maus | umschauen | `E` | Ort erklären |
| `Shift` | rennen | `M` | Karte und Reisen |
| `Leertaste` | springen | `T` | Tageszeit |
| `C` | ducken | `L` | Glocken läuten |
| `F` | fliegen | `G` | Grafikstufe |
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
js/          Stadtplan, Gelände, Häuser, Bauten, Leute, Klang, Sprache
tex/         Texturen
snd/         Tonaufnahmen
docs/        Bilder für diese README
```

## Wie echt ist das?

**Belegt** sind Straßennetz, Plätze, Teich, Damm, Flusslauf und die Lage der Hauptbauten. **Geschätzt** sind Gebäude- und Geländehöhen, Farben und Innenräume. Personen und Gespräche sind erfunden. Kein Historiker hat die Szene geprüft; als wissenschaftliche Quelle taugt sie nicht. Die vollständigen Quellen stehen im Spiel unter *„Was ist belegt? Quellen und Dank“*.

## Dank

Vorbild ist [„Savona, 1525“ von mirkodandrea](https://mirkodandrea.github.io/savona-1525/) (Code MIT, Inhalte CC BY 4.0). Von dort stammen Grundtexturen, Laubbilder und Tonaufnahmen, hier umgearbeitet. Ursprünge: Poly Haven und ambientCG (CC0), Schritte von Fantozzi und Kenney (CC0), Wind von IgnasD (CC0), Glocken von Cles, Aufnahme Cirolini P. (CC0).

Gebaut mit [three.js](https://threejs.org/), [postprocessing](https://github.com/pmndrs/postprocessing) und [N8AO](https://github.com/N8python/n8ao).
