// core/createElement.ts
var CreateElement = class {
  _element;
  _tipo;
  _atributs;
  _content;
  constructor(tipo, atributs, content) {
    this._tipo = tipo;
    this._atributs = atributs;
    this._content = content;
    this._element = document.createElement(this._tipo);
  }
  elements() {
    for (const [clave, valor] of Object.entries(this._atributs)) {
      this._element.setAttribute(clave, valor);
    }
    const contenidos = Array.isArray(this._content) ? this._content : [
      this._content
    ];
    for (const item of contenidos.filter((x) => x !== void 0)) {
      procesar(item).then((resuelto) => {
        if (typeof resuelto === "string") {
          this._element.appendChild(document.createTextNode(resuelto));
        } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
          this._element.appendChild(resuelto);
        }
      });
    }
    async function procesar(item) {
      if (typeof item === "function") {
        return await procesar(item());
      }
      if (item instanceof Promise) {
        return await item;
      }
      return item;
    }
    const instanceSelf = !this._element ? this._element : this._element;
    return document.body.appendChild(instanceSelf);
  }
  getElement() {
    return this._element;
  }
  getTipo() {
    return this._tipo;
  }
  getAtributs() {
    return this._atributs;
  }
  getContent() {
    return this._content;
  }
  setElement(element) {
    this._element = element;
  }
  setTipo(tipo) {
    this._tipo = tipo;
  }
  setAtributs(atributs) {
    this._atributs = atributs;
  }
  setContent(content) {
    this._content = content;
  }
};

// core/components.ts
var Components = class {
  elements;
  tag;
  attributes;
  contents = null;
  component;
  constructor(opts) {
    this.tag = opts.tag;
    this.attributes = opts.attributes;
    this.contents = opts.contents ?? [
      this.tag
    ];
    this.component = new CreateElement(this.tag, this.attributes, this.contents);
    this.elements = this.component.getElement();
  }
  build() {
    const buildingElement = this.component;
    return buildingElement?.elements();
  }
};

// scripts/components/headings.ts
var H1 = class extends Components {
  contentet;
  constructor(_contentet) {
    super({
      tag: "h1",
      attributes: {},
      contents: [
        _contentet
      ]
    });
    this.contentet = _contentet;
  }
};
var H2 = class extends Components {
  contentet;
  constructor(_contentet) {
    super({
      tag: "h2",
      attributes: {},
      contents: [
        _contentet
      ]
    });
    this.contentet = _contentet;
  }
};

// scripts/imports/useHeadings.ts
function haches1() {
  const h1 = new H1("Soy el H1!\xA1Estoy en el header del body");
  return h1.build();
}
function haches2() {
  const h2 = new H2("Soy el H2!\xA1Estoy en el main, en medio");
  return h2.build();
}

// scripts/body.ts
var Header = class extends Components {
  _contentet;
  constructor(contentet) {
    super({
      tag: "header",
      attributes: {},
      contents: [
        contentet
      ]
    });
    this._contentet = contentet;
  }
};
var Main = class extends Components {
  _contentent;
  constructor(contentent) {
    super({
      tag: "main",
      attributes: {},
      contents: [
        contentent
      ]
    });
    this._contentent = contentent;
  }
};
function _header() {
  const mastHeader = new Header([
    haches1()
  ]);
  return mastHeader.build();
}
function _main() {
  const main = new Main([
    haches2()
  ]);
  return main.build();
}
var Body = class extends Components {
  _contentet;
  constructor(contentet) {
    super({
      tag: "div",
      attributes: {
        id: "container"
      },
      contents: [
        contentet
      ]
    });
    this._contentet = contentet;
  }
};

// main.ts
function bodyContainer() {
  const ofBody = new Body([
    _header(),
    _main()
  ]);
  return ofBody.build();
}
bodyContainer();
