import expand from "emmet";

/** Weg vom Ende des eingefügten HTML zur Einfügestelle, ausgedrückt in Tastendrücken. */
export interface CursorMove {
  up: number;
  left: number;
  select: number;
}

export interface Expansion {
  html: string;
  cursor?: CursorMove;
}

// Zeichen aus der Private Use Area markieren die Einfügestellen, bis ihre Position feststeht.
const FIELD = /\uE000([^\uE000\uE001]*)\uE001/g;

const segmenter = new Intl.Segmenter();
const countCharacters = (text: string) => [...segmenter.segment(text)].length;
const removeMarkers = (text: string) => text.replace(FIELD, "$1");

export function expandAbbreviation(abbreviation: string, indent: string): Expansion {
  const marked = expand(abbreviation, {
    options: {
      "output.indent": indent,
      "output.field": (_index, placeholder) => `\uE000${placeholder}\uE001`,
    },
  });
  const html = removeMarkers(marked);

  // Leere Stellen haben Vorrang vor vorbelegten wie "device-width" im "!"-Snippet.
  const fields = [...marked.matchAll(FIELD)];
  const field = fields.find((match) => match[1] === "") ?? fields[0];
  if (!field) return { html };

  const linesAfter = removeMarkers(marked.slice(field.index + field[0].length)).split("\n");
  return {
    html,
    cursor: { up: linesAfter.length - 1, left: countCharacters(linesAfter[0]), select: countCharacters(field[1]) },
  };
}
