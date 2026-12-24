// emmet liefert Typen mit, verweist in seinen package.json-"exports" aber nicht darauf.
declare module "emmet" {
  interface Options {
    "output.indent"?: string;
    "output.field"?: (index: number, placeholder: string) => string;
  }
  export default function expand(abbreviation: string, config?: { options?: Options }): string;
}
