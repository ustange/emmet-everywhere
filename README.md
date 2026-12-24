# Emmet Everywhere

Raycast-Extension, die Emmet-Abkürzungen in jeder App verfügbar macht.

1. „Expand Emmet Abbreviation“ in Raycast starten
2. Abkürzung eingeben, z. B. `ul>li.item$*3>a{Link $}`
3. **↵** expandiert und zeigt das HTML als Vorschau
4. **↵** schließt das Fenster und fügt das HTML in die aktive App ein (änderbar, siehe Ausgabe)

## Ausgabe

Unter „Output“ legst du fest, was das zweite **↵** tut: einfügen (Standard), nur in die Zwischenablage kopieren oder beides. **⌘↵** kopiert nur, bzw. fügt ein, wenn „Copy to Clipboard“ eingestellt ist.

## Einrückung

In den Raycast-Einstellungen der Extension unter „Indentation“ wählbar: Tab (Standard) oder 1–8 Leerzeichen.

## Cursor (optional)

Standardmäßig aus, einschaltbar über „Place cursor at the first edit point“. Nach dem Einfügen springt der Cursor dann an die erste leere Stelle (Tag-Inhalt oder Attribut). Gibt es nur vorbelegte Stellen, wird die erste markiert.

Mögliche Probleme, weil dafür Pfeiltasten simuliert werden:

- Raycast braucht Freigaben unter Datenschutz & Sicherheit → Bedienungshilfen und Automation („System Events“).
- Die Position kann danebenliegen, wenn der Editor lange Zeilen umbricht oder eingefügten Code umformatiert.
- Bei langem HTML dauert der Sprung einen Moment. Erst weitertippen, wenn der Cursor steht.

## Installation

Benötigt Node ≥ 22.22.2 (`nvm use`).

```bash
npm install
npm run dev
```

Nach dem ersten `npm run dev` bleibt die Extension in Raycast installiert, der Prozess kann mit Ctrl+C beendet werden.
