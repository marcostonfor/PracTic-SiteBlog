import { TagsHtml } from "../../core/tagsHtml.ts";
import { Components } from "../../core/components.ts";
import { Constructor } from "../../core/helpers/helperTipos.ts";



abstract class EspecialTags<K extends "br" | "hr"> implements TagsHtml<K> {
  taghtml: Components<K> | undefined;
  public BR?: Constructor<Components<K>>;

  constructor(opts?: { _taghtml?: Components<K>; _br?: Constructor<any> }) {
    this.taghtml = opts?._taghtml;
    this.BR = opts!._br!;
  }

 abstract setClase():void;
}

class saltos extends EspecialTags<"br"> {
  constructor(opts?: {_br: Constructor<Components<"br">>}) {
    super({_br: opts?._br});
  }
  setClase(): void {
    const Elbr = class extends Components<"br">{
        constructor(){
            super({tag: "br", attributes: {}, contents: []});
        }
    }
    this.BR = Elbr;
  }
}
const lineaAbajo = new saltos();
lineaAbajo.setClase();
if(!lineaAbajo.BR) throw new Error("No funciona el salto de linea.");
const br = new lineaAbajo.BR()?.build() as Node;

export { br };