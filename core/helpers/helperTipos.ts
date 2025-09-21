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

export type { Contenido, ContenidoParam, Tag };