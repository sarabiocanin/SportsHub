export class Akcija {
    _id = ""
    naziv = ""
    status = false
    odDatum: Date | string = ""
    doDatum: Date | string = ""
    procenat = 0
    fiksni = 0
}

export class TopAkcija {
    objekatNaziv = "";
    proizvodId = "";
    proizvodNaziv = "";
    proizvodCena = 0;
    proizvodSlike: string[] = [];
    akcija = new Akcija();
}

export class Teren {
    _id = ""
    ime = ""
    tip = ""
    kapacitet = 0
    opis = ""
    sport = ""
    akcija : Akcija[] = []
}

export class Komentar {
    korisnik = ""
    tekst = ""
    status = ""
}

export class Proizvod {
    _id = ""
    naziv = ""
    sport = ""
    cena = 0
    zalihe = 0
    slike: string[] = []
    akcije: Akcija[] = []
}

export class RadnoVremeDan {
    open = "";
    close = "";
}

export class RadnoVreme {
    pon: RadnoVremeDan = new RadnoVremeDan();
    uto: RadnoVremeDan = new RadnoVremeDan();
    sre: RadnoVremeDan = new RadnoVremeDan();
    cet: RadnoVremeDan = new RadnoVremeDan();
    pet: RadnoVremeDan = new RadnoVremeDan();
    sub: RadnoVremeDan = new RadnoVremeDan();
    ned: RadnoVremeDan = new RadnoVremeDan();
}

export class Objekat {
    _id = ""
    naziv = ""
    adresa = ""
    maticniBroj = ""
    pib = ""
    like = 0
    dislike = 0
    ocena = 0
    cena = 0
    kazneni = 0
    zaposleni: String[] = []
    status = ""
    tereni: Teren[] = []
    proizvodi: Proizvod[] = []
    komentari: Komentar[] = []
    workingHours: RadnoVreme = new RadnoVreme();
    slike: string[]=[]
}