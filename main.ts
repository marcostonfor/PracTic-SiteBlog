import { Body, _header, _main } from "./scripts/body.ts";

function bodyContainer(){
    const ofBody = new Body([_header(), _main()]);
    return (ofBody.build() as Node)
}

bodyContainer();