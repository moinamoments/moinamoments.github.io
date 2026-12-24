# MOINA – Golden Moments · Website

Statische Marketing-Website für den mobilen Verkaufsanhänger **MOINA – Golden Moments**
(Crêpes, Churros, Kaffee, Kakao; Mutzen nur beim Catering). Im Betrieb seit 26.09.2026.

Kein Build-Prozess, keine Abhängigkeiten – reines HTML, CSS und JavaScript.
Direkt über GitHub Pages hostbar.

---

## Lokal ansehen

`index.html` einfach im Browser öffnen (Doppelklick). Das reicht für alles außer
sehr strengen Browser-Einstellungen.

---

## Dateien

```
index.html            Startseite (alle Abschnitte)
impressum.html        Impressum – Platzhalter, muss ausgefüllt werden
datenschutz.html      Datenschutzerklärung – Platzhalter, muss geprüft werden
assets/css/style.css  Gesamtes Design
assets/js/menu-data.js  ► SPEISEKARTE – hier die Menüitems pflegen
assets/js/termine-data.js ► TERMINE – hier Markt- und Festtermine eintragen
assets/js/main.js       Navigation, Galerie, Karte, Termine, strukturierte Daten
assets/img/           Web-optimierte Bilder
quellbilder/          Original-Fotos (für die Website nicht nötig)
.nojekyll             Nötig, damit GitHub Pages die Dateien 1:1 ausliefert
```

---

## Was noch ausgefüllt werden muss

Nichts Zwingendes mehr. Laufend zu pflegen sind nur die Termine (siehe unten).

Die Speisekarte steht in `assets/js/menu-data.js` (Stand: Dezember 2026, alle Positionen mit Preis).
Die Preisspanne (2,50 € bis 7,50 €) ist als `priceRange` im JSON-LD in `index.html` hinterlegt
und wird bei Preisänderungen von Hand nachgezogen.

Kontaktdaten, Impressum und Datenschutzerklärung sind vollständig ausgefüllt
(Mehmet Gelgel, Kiel, `info@moinamoments.de`, Kleinunternehmer nach § 19 UStG).

### Termine pflegen

Alle Markt- und Festtermine stehen in `assets/js/termine-data.js`. Es gibt zwei Arten:

```js
// Regelmäßig – aktuell der Wochenmarkt
{ jeden: "Samstag", von: "08:00", bis: "13:00",
  titel: "Markt am Exerzierplatz", ort: "Exerzierplatz", stadt: "Kiel",
  ankuendigung: true }

// Einmalig – z. B. ein Stadtfest
{ datum: "2026-11-14", von: "11:00", bis: "18:00",
  titel: "Martinsmarkt", ort: "Rathausplatz", stadt: "Kiel" }
```

* Regelmäßige Termine rechnen den nächsten Wochentag selbst aus. Optional:
  `ab: "JJJJ-MM-TT"` (erster Termin), `endet: "JJJJ-MM-TT"` (letzter Termin),
  `ausser: ["2026-12-26"]` (einzelne Ausfälle, z. B. Feiertage oder Urlaub)
* Uhrzeiten in Kieler Zeit, Sommer- und Winterzeit werden automatisch berücksichtigt
* Die Karte zeigt „Heute“/„Morgen“ bzw. „Samstags“ und verlinkt den Ort auf Google Maps
* Vergangene Termine verschwinden von selbst, sobald ihre Endzeit vorbei ist
* Ist kein Termin eingetragen, erscheint der Platzhalter „Nächster Termin folgt“
* Für Google: Einzeltermine und die nächsten vier Termine je regelmäßigem Eintrag als `Event`
* Optional: `hinweis: "..."` für eine zusätzliche Zeile, `ankuendigung: true` für den Hinweis im Startbereich

**Pause (`TERMINPAUSE`):** Am Ende von `termine-data.js` steht die Konstante `TERMINPAUSE`:

```js
const TERMINPAUSE = {
  bis: "2027-01-02",          // JJJJ-MM-TT, einschließlich
  titel: "Weihnachtspause",
  text: "Unseren nächsten Markttermin geben wir hier bekannt."
};
```

* Bis einschließlich `bis` (Kieler Datum) sind **alle regelmäßigen Termine** („jeden …“) ausgeblendet:
  keine Karte, keine Ankündigung im Startbereich, keine Event-Daten für Google. Stattdessen zeigt die
  Terminkarte `titel` und `text`. Einzeltermine (`datum: …`) bleiben sichtbar.
* Am Tag nach `bis` endet die Pause von selbst, und der nächste Samstag erscheint wieder.
  Vorher prüfen, ob der Markt dann wirklich stattfindet, sonst `bis` verlängern.
* Abschalten: die Konstante löschen.
* **Findet ein Termin während der Pause doch statt:** `bis` vorziehen **und** das Datum aus `ausser`
  des regelmäßigen Termins streichen. Beides gemeinsam anpassen, sonst bleibt der Termin ausgeblendet
  (die Daten stehen derzeit doppelt: `ausser` und `bis`).

**Fester Text:** Der Samstagsmarkt steht außerdem fest in der Meta-Beschreibung
(`<head>` von `index.html`) und im Footer. Falls der Markt endet, dort mit ändern.

### Speisekarte pflegen

Alles steckt in `assets/js/menu-data.js`. Ein Eintrag sieht so aus:

```js
{ name: "Zucker & Zimt", desc: "Der Klassiker.", price: "4,50 €", tag: "Beliebt" }
```

* `price` weglassen → es erscheint ein „—“ als Platzhalter
* `tag` ist optional (z. B. „Beliebt“, „Klassiker“, „Saison“). Keine Tags „Vegan“/„Vegetarisch“ ohne Beleg
* Neue Kategorie = neuer Block mit `id`, `label` und `items` – der Reiter erscheint automatisch

---

## Veröffentlichen über GitHub Pages

Repository: **`moinamoments/moinamoments.github.io`** (User-/Org-Pages, läuft auf Root-Ebene).

Änderungen hochladen:

```bash
git add . && git commit -m "..." && git push
```

Einmalig im Repository: **Settings → Pages → Source: „Deploy from a branch“**,
Branch `main`, Ordner `/ (root)` → Save.
Ohne eigene Domain ist die Seite dann unter `https://moinamoments.github.io/` erreichbar.

### Eigene Domain: moinamoments.de

Die Seite ist vollständig auf **`moinamoments.de`** ausgerichtet (Canonical-URL,
Social-Preview, strukturierte Daten, E-Mail-Adresse). Die Datei `CNAME` im Repo-Root
teilt GitHub Pages die Domain mit – sie darf nicht gelöscht werden.

DNS beim Registrar (Namecheap → Domain List → Manage → **Advanced DNS**):

| Typ | Host | Wert |
|---|---|---|
| A Record | `@` | `185.199.108.153` |
| A Record | `@` | `185.199.109.153` |
| A Record | `@` | `185.199.110.153` |
| A Record | `@` | `185.199.111.153` |
| CNAME Record | `www` | `moinamoments.github.io.` |

Danach im Repository unter **Settings → Pages → Custom domain** `moinamoments.de`
eintragen und **„Enforce HTTPS"** anhaken, sobald es auswählbar ist. Das Zertifikat wird
erst nach der DNS-Propagierung ausgestellt – das kann bis zu 24 Stunden dauern.

Die Apex-Domain `moinamoments.de` ist die kanonische Adresse, `www` leitet dorthin um.

### E-Mail: info@moinamoments.de (Zoho Mail, EU-Rechenzentrum)

Das Postfach liegt bei **Zoho Mail EU**. Die dafür nötigen DNS-Einträge stehen bei
Namecheap unter Advanced DNS und sind unabhängig von den A-Records der Website:

| Typ | Host | Wert | Prio |
|---|---|---|---|
| MX | `@` | `mx.zoho.eu` | 10 |
| MX | `@` | `mx2.zoho.eu` | 20 |
| MX | `@` | `mx3.zoho.eu` | 50 |
| TXT | `@` | `v=spf1 include:zohomail.eu ~all` | – |
| TXT | `@` | `zoho-verification=zb85702319.zmverify.zoho.eu` | – |
| TXT | `zmail._domainkey` | `v=DKIM1; k=rsa; p=…` | – |

SPF und DKIM sind aktiv und geprüft.

Wichtig: Die MX-Einträge dürfen nicht auf `@` mit den GitHub-A-Records verwechselt
werden. Beide existieren parallel, MX steuert nur die Mailzustellung.

#### DMARC – noch offen

`_dmarc.moinamoments.de` existiert nicht. Ohne DMARC sagt die Domain den
Empfängerservern nicht, was mit Mails passieren soll, die SPF und DKIM nicht
bestehen – Spoofing im Namen der Domain bleibt so folgenlos, und die
Zustellbarkeit bei Gmail und Outlook ist schlechter als nötig.

Neuer TXT-Eintrag bei Namecheap, Host `_dmarc`:

```
v=DMARC1; p=none; rua=mailto:info@moinamoments.de; adkim=r; aspf=r
```

`p=none` heißt: nur beobachten, nichts blockieren. Das ist der richtige Start –
zuerst zwei Wochen die Berichte ansehen, ob wirklich alle legitimen Mails SPF und
DKIM bestehen. Danach auf die schärfere Stufe wechseln:

```
v=DMARC1; p=quarantine; rua=mailto:info@moinamoments.de; adkim=r; aspf=r
```

Die `rua`-Berichte kommen als XML-Anhänge und sind ohne Auswertungstool mühsam zu
lesen. Wenn sie stören, kann der `rua`-Teil entfallen – der Schutz bleibt.

---

## Kontakt

Es gibt **kein Formular** mehr. Der Kontaktbereich in `index.html` enthält einen
`mailto:`-Button, der das Standard-Mailprogramm des Besuchers mit vorbereitetem
Betreff und Textgerüst (Anlass, Wunschtermin, Ort, Gästezahl) öffnet.

Das braucht kein JavaScript und keinen Server – funktioniert also auch auf GitHub Pages
zuverlässig. Empfängeradresse und Textvorlage stehen direkt im `href` des Links
(Abschnitt `contact-cta` in `index.html`); Sonderzeichen dort sind URL-kodiert
(`%20` Leerzeichen, `%0A` Zeilenumbruch, `%C3%BC` = ü).

---

## Besucherzählung: GoatCounter

Eingebunden, aber **noch nicht aktiv**. Zum Einschalten:

1. Auf [goatcounter.com](https://www.goatcounter.com) ein Konto anlegen und einen Code
   wählen, z. B. `moina` → die Auswertung liegt dann auf `https://moina.goatcounter.com`.
2. In `assets/js/main.js` ganz oben eintragen:

```js
goatCounterCode: "moina"
```

3. Committen und pushen. Fertig – kein weiterer Code nötig.

Solange das Feld leer ist, wird das Zählskript gar nicht geladen; die Seite stellt dann
außer den Google Fonts keine Anfragen an Dritte.

**Warum GoatCounter passt:** keine Cookies, keine gespeicherten IP-Adressen, kein
Cookie-Banner nötig. Das Skript ist rund 3 KB groß und wird asynchron geladen. Sendet der
Browser „Do Not Track“, lädt es gar nicht erst.

**Zwei Punkte zum Prüfen:**

* Der kostenlose Tarif von GoatCounter ist für private Nutzung gedacht. Für einen
  Gewerbebetrieb bitte die aktuellen Nutzungsbedingungen ansehen – gegebenenfalls ist ein
  kostenpflichtiger Tarif fällig oder eine Spende erwartet.
* Für eine Auftragsverarbeitung nach Art. 28 DSGVO wird üblicherweise ein AV-Vertrag
  benötigt. GoatCounter stellt dazu Informationen bereit; das gehört einmal geklärt.

Abschnitt 4 der Datenschutzerklärung beschreibt den Dienst bereits vollständig.

---

## Strukturierte Daten (SEO)

Zwei Ebenen, damit `menu-data.js` die einzige Pflegestelle für die Karte bleibt:

**Statisch in `index.html`** – ein `@graph` mit `FoodEstablishment` und `WebSite`:
Name, Beschreibung, Telefon, E-Mail, Logo, Bilder, Gründer, Adresse auf Ortsebene
(bewusst ohne Straße), `areaServed` als `City` Kiel plus `State` Schleswig-Holstein und Hamburg
und ein `contactPoint` mit der telefonischen Erreichbarkeit.

**Dynamisch aus `assets/js/main.js`** – `initMenuSchema()` baut aus `MENU` ein
`Menu`-Objekt mit allen Kategorien und Gerichten und hängt es als zweiten
JSON-LD-Block an. Preise werden nur ausgegeben, wenn in `menu-data.js` welche
stehen; `—` und leere Werte werden übersprungen. Diät-Tags („Vegan“,
„Vegetarisch“) sind bewusst abgeschaltet (`DIETS` in `main.js` leer), bis
Rezeptur, Lab und Frittieröl belegt sind.

Sobald du die Preise einträgst, erscheinen sie also ohne weiteres Zutun in den
strukturierten Daten.

> **Noch offen:** `openingHoursSpecification` – die angegebenen Zeiten sind die
> telefonische Erreichbarkeit, keine Verkaufszeiten. Wenn es feste Standzeiten
> gibt, gehören sie als `openingHoursSpecification` ergänzt.
>
> **Preise ändern:** nur in `menu-data.js`. Der `priceRange` im `<head>` von
> `index.html` muss dabei von Hand mitgezogen werden, wenn sich die günstigste
> oder teuerste Position ändert.

Prüfen lässt sich das Ergebnis mit dem
[Rich Results Test](https://search.google.com/test/rich-results) – dort die URL
`https://moinamoments.de/` eingeben.

---

## Bilder

Die Fotos aus `quellbilder/` wurden zugeschnitten und komprimiert nach `assets/img/`
gelegt (das Logo z. B. von 11,5 MB auf 49 KB). Neue Bilder bitte ebenfalls verkleinern –
Breite maximal ca. 1800 px, JPEG-Qualität ~82.
