/* ==========================================================================
   MOINA – Speisekarte
   --------------------------------------------------------------------------
   Diese Datei ist die einzige Stelle, die für die Speisekarte geändert
   werden muss – sie speist sowohl die Karte auf der Website als auch die
   strukturierten Daten für Google (siehe initMenuSchema in main.js).

   Aufbau eines Eintrags:
     { name: "Bezeichnung", desc: "Kurzbeschreibung", price: "4,50 €", tag: "Neu" }

   - price: weglassen oder "" -> es wird PRICE_PLACEHOLDER angezeigt ("—")
   - tag:   optional, z. B. "Beliebt", "Neu", "Klassiker". KEINE Tags
            "Vegan"/"Vegetarisch" ohne Beleg (Rezeptur, Lab, Frittieröl).
   - note:  optionaler Hinweis über der Kategorie

   Nur bestätigte Preise eintragen. Einträge ohne Preis erscheinen als "—"
   und nicht in den strukturierten Daten.
   Stand 2026-12-21.
   ========================================================================== */

const PRICE_PLACEHOLDER = "—";

const MENU = [
  {
    id: "crepes-suess",
    label: "Crêpes süß",
    items: [
      { name: "Zimt & Zucker",        desc: "Der Klassiker – hauchdünn, frisch von der Platte.", price: "4,50 €", tag: "Klassiker" },
      { name: "Nutella",              desc: "Warm verstrichen, bis sie glänzt.",                 price: "5,00 €" },
      { name: "Yogurette",            desc: "Geschmolzene Yogurette – fruchtig und cremig.",     price: "5,50 €" },
      { name: "Kinderriegel",         desc: "Geschmolzener Kinderriegel, warm verstrichen.",     price: "5,50 €", tag: "Beliebt" },
      { name: "Apfelmus",             desc: "",                                                  price: "5,00 €" },
      { name: "Karamell",             desc: "Warme Karamellsoße.",                               price: "5,00 €" },
      { name: "Erdbeersoße",          desc: "",                                                  price: "5,00 €" },
      { name: "Schokosoße",           desc: "",                                                  price: "5,00 €" },
      { name: "Lotus Biscoff",        desc: "Cremiger Lotus-Biscoff-Aufstrich, warm verstrichen, mit zerbröseltem Karamellkeks.", price: "5,00 €" }
    ]
  },
  {
    id: "crepes-herzhaft",
    label: "Crêpes herzhaft",
    // Herzhaft aktuell nur Gouda. Keine Vegetarisch-/Vegan-Aussage ohne Beleg.
    items: [
      { name: "Gouda",                desc: "Geschmolzener Gouda.",                              price: "5,00 €" }
    ]
  },
  {
    id: "churros",
    label: "Churros",
    note: "In Zimt-Zucker gewälzt, Zimt-Zucker ist inklusive. Auf Wunsch mit Soße (Karamell, Erdbeersoße oder Schokosoße) für 0,50 € extra.",
    items: [
      { name: "Churros S",            desc: "Frisch ausgebacken.", price: "2,50 €" },
      { name: "Churros M",            desc: "Frisch ausgebacken.", price: "5,00 €" },
      { name: "Churros L",            desc: "Frisch ausgebacken.", price: "7,50 €" }
    ]
  },
  {
    id: "kaffee-kakao",
    label: "Kaffee & Kakao",
    items: [
      { name: "Kaffee Crema",         desc: "Frisch gemahlen.",                     price: "3,00 €" },
      { name: "Cappuccino",           desc: "Mit feinporigem Milchschaum.",         price: "3,30 €" },
      { name: "Kakao",                desc: "",                                     price: "3,00 €" }
    ]
  }
];
