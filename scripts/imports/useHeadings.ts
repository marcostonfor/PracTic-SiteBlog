import { H1, H2, H3, H4, H5, H6 } from '../components/headings.ts';
import { br } from "../components/especialTags.ts";


export function haches1(){
    const h1: H1 = new H1(["Soy el hache 1!¡", br, "Estoy en el header, arriba."]);
    return (h1.build() as Node);
}

export function haches2(){
    const h2: H2 = new H2("Soy el H2!¡Estoy en el main, en medio");
    return h2.build();
}

export function haches3(){
    const h3: H3 = new H3("Soy el H3!¡");
    return h3.build();
}

export function haches4(){
    const h4: H4 = new H4("Soy el H4!¡");
    return h4.build();
}

export function haches5(){
    const h5: H5 = new H5("Soy el H5!¡");
    return h5.build();
}

export function haches6(){
    const h6: H6 = new H6("Soy el H6!¡");
    return h6.build();
}