import { Components } from "./components.ts";

export interface TagsHtml<K extends keyof HTMLElementTagNameMap> {
    taghtml: Components<K> | undefined;
}