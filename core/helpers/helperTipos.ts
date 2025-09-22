// deno-lint-ignore-file no-explicit-any
import { Components } from "../components.ts";



type Contenido =
  | Node
  | string
  | HTMLElement
  | DocumentFragment
  | Promise<string>
  | []
  | (() => string | HTMLElement | DocumentFragment | Promise<string> | Node | []);


type ContenidoParam = Contenido | Contenido[];

type Tag = HTMLElement | DocumentFragment;

type Heading =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | (() => "h1" | "h2" | "h3" | "h4" | "h5" | "h6");

type Haches = Heading | Heading[];

type Containers<T extends keyof HTMLElementTagNameMap = keyof HTMLElementTagNameMap> =
  | keyof HTMLElementTagNameMap[T]
  | HTMLElement
  | Node
  | (() => keyof HTMLElementTagNameMap | HTMLElement | Node);

/* type ContainersHelper =
  | ContenidoParam
  | boolean;
 */
type ContainersUse<C extends Node = Node> = Containers<any> | ((c: C) => Containers<any>
);

type Constructor<T extends Components<any> = Components<any>> = new (...args: any[]) => T | undefined;


export type { Contenido, ContenidoParam, Tag, Haches, Containers, ContainersUse, Constructor };