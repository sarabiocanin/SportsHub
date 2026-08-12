export class Zahtev {
    korisnik="";
    status="";
}

export class Oglas {
    _id="";
    rezervacijaId="";
    nazivObjekta="";
    adresa="";
    terenIme="";
    sport="";
    datum=new Date();
    odVreme="";
    doVreme="";
    mesta=0;
    rezervisao="";
    zahtevi: Zahtev[]=[];
    status="";
}
