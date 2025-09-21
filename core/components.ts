import { CreateElement } from "./createElement.ts";
import { Contenido, ContenidoParam } from "./helpers/helperTipos.ts";

export abstract class Components<K extends keyof HTMLElementTagNameMap> {
    protected elements: HTMLElement;
    protected tag: K;
    protected attributes: Record<string, string>;
    protected contents: ContenidoParam | Contenido | [] | null = null;
    protected component?;

    constructor(opts: { tag: K, attributes: Record<string, string>, contents?: ContenidoParam | Contenido | [] }) {
        this.tag = opts.tag;
        this.attributes = opts.attributes;
        this.contents = opts.contents ?? [this.tag];
        this.component = new CreateElement(this.tag, this.attributes, this.contents);
        this.elements = this.component.getElement();

    }

    public build() {
        const buildingElement = this.component;
        return buildingElement?.elements();

    }
}