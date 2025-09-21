import { Components } from "../../core/components.ts";
import { ContenidoParam } from "../../core/helpers/helperTipos.ts";


export class H1 extends Components<"h1"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h1", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}

export class H2 extends Components<"h2"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h2", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}

export class H3 extends Components<"h3"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h3", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}

export class H4 extends Components<"h4"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h4", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}

export class H5 extends Components<"h5"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h5", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}

export class H6 extends Components<"h6"> {
    private contentet: ContenidoParam;
    constructor(_contentet: ContenidoParam) {        
        super({tag: "h6", attributes: {}, contents: [_contentet] as ContenidoParam});
        this.contentet = _contentet;
    }
}