import { Components } from "../core/components.ts";
import { ContenidoParam } from '../core/helpers/helperTipos.ts';
import { haches1, haches2, haches3, haches4, haches5, haches6 } from "./imports/useHeadings.ts";

class Header extends Components<"header"> {
  private _contentet: ContenidoParam;
  constructor(contentet: ContenidoParam) {
    super({ tag: "header", attributes: {}, contents: [contentet] as ContenidoParam });
    this._contentet = contentet;
  }
}

class Main extends Components<"main"> {
  private _contentent: ContenidoParam;
  constructor(contentent: ContenidoParam) {
    super({ tag: "main", attributes: {}, contents: [contentent] as ContenidoParam });
    this._contentent = contentent;
  }
}

class _Footer extends Components<"footer"> { }

export function _header() {
  const mastHeader = new Header([haches1()] as ContenidoParam);
  return (mastHeader.build() as Node);
}

export function _main() {
  const main = new Main([haches2()] as ContenidoParam);
  return (main.build() as Node)
}

export class Body extends Components<"div"> {
  private _contentet: ContenidoParam;
  constructor(contentet: ContenidoParam) {
    super({ tag: "div", attributes: { id: "container" }, contents: [contentet] as ContenidoParam });
    this._contentet = contentet;
  }

}