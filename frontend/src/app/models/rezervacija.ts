export class RezervacijaInfo{
    rezervacija = new Rezervacija();
    objekatNaziv = "";
    adresa = "";
    terenIme = "";
}

export class Rezervacija{
    _id = "";
    objekatId = "";
    terenId = "";
    rezervisao = "";
    trener = "";
    ucesnici = [];
    datum = new Date();
    odVreme = "";
    doVreme = "";
    individualni = false;
    status = "";
    sport = "";
}