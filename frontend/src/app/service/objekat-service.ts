import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Objekat, Proizvod, RadnoVreme, TopAkcija } from '../models/objekat';

@Injectable({
  providedIn: 'root',
})
export class ObjekatService {

  private httpClient = inject(HttpClient)

  getObjekte() {
    return this.httpClient.get<Objekat[]>("http://localhost:4000/objekat/getObjekte");
  }

  getObjekat(n: string) {
    const data = {naziv: n}
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/getObjekat", data);
  }

  nadjiObjekatPoMaticnomBroju(maticniBroj: string) {
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/nadjiObjekatPoMaticnomBroju", { maticniBroj });
  }

  dodajZaposlenog(maticniBroj: string, zaposleni: string) {
    return this.httpClient.post<AnalyserOptions>("http://localhost:4000/objekat/dodajZaposlenog", { maticniBroj, zaposleni });
  }

  registerObjekat(naziv: string, adresa: string, maticniBroj: string, pib: string, zaposleni: string) {
    return this.httpClient.post("http://localhost:4000/objekat/registerObjekat", { naziv, adresa, maticniBroj, pib, zaposleni});
  } 

  topObjekti() {
    return this.httpClient.get<Objekat[]>("http://localhost:4000/objekat/getTopObjekti");
  }

  getProizvodi() {
    return this.httpClient.get<Proizvod[]>("http://localhost:4000/objekat/getProizvodi");
  }

  getProizvod(id: string) {
    return this.httpClient.post<Proizvod | null>("http://localhost:4000/objekat/getProizvod", { id });
  }

  topAkcije() {
    return this.httpClient.get<TopAkcija[]>("http://localhost:4000/objekat/getTopAkcije");
  }

  gradovi() {
    return this.httpClient.get<string[]>("http://localhost:4000/objekat/gradovi");
  }

  pronadjiObjekat(n: string, a: string, s: string, t: string) {
    const data = {
      naziv: n, 
      adresa: a,
      sport: s,
      tip: t
    }
    return this.httpClient.post<Objekat[]>("http://localhost:4000/objekat/pronadjiObjekat", data);
  }

  mojiObjekti(n: string) {
    const data = {
      kor_ime: n,
    }
    return this.httpClient.post<Objekat[]>("http://localhost:4000/objekat/mojiObjekti", data);
  }
  
  dodajTeren(n:string, i:string, t:string, k:number, o:string, s:string){
    const data = {
      naziv:n, ime: i, tip: t, kapacitet:k, opis: o, sport:s
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajTeren", data);
  }

  obrisiTeren(n:string, id:string){
    const data = {
      nazivObjekta:n, terenID: id
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/obrisiTeren", data);
  }

  urediTeren(n:string, id:string, i:string, t:string, k:number, o:string, s:string){
    const data = {
      naziv:n, terenID: id, ime: i, tip: t, kapacitet:k, opis: o, sport:s
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/urediTeren", data);
  }

  dodajProizvod(n:string,p:string, s:string, c:number, z:number, sl:string[]){
    const data = {
      objekat:n, naziv: p, sport: s, cena: c, zalihe: z, slike: sl
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajProizvod", data);
  }

  obrisiProizvod(n:string, id:string){
    const data = {
      nazivObjekta:n, proizvodID: id
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/obrisiProizvod", data);
  }

  dodajSlikuProizvod(n:string, id:string, slika:string){
    const data = {
      nazivObjekta:n, proizvodID: id, slika:slika
    }
    return this.httpClient.post<Proizvod>("http://localhost:4000/objekat/dodajSlikuProizvod", data);
  }

  obrisiSlikuProizvod(n:string, id:string, slika:string){
    const data = {
      nazivObjekta:n, proizvodID: id, slika:slika
    }
    return this.httpClient.post<Proizvod>("http://localhost:4000/objekat/obrisiSlikuProizvod", data);
  }

  urediProizvod(n:string, id:string, p:string, s:string, c:number, z:number){
    const data = {
      nazivObjekta:n, proizvodID: id, naziv: p, sport: s, cena: c, zalihe: z
    }
    return this.httpClient.post<Proizvod>("http://localhost:4000/objekat/urediProizvod", data);
  }

  obrisiSliku(n:string, slika:string){
    const data = {
      nazivObjekta:n, slika:slika
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/obrisiSliku", data);
  }

  dodajKomentar(n:string, k:string, t:string){
    const data = {
      naziv:n, korisnik: k, tekst: t
    }
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajKomentar", data);
  }

  dostupniSportovi(n:string){
    const data = {
      naziv:n
    }
    return this.httpClient.post<string []>("http://localhost:4000/objekat/dostupniSportovi", data);
  }

  sacuvajPromene(naziv: string, cena: number, kazneni: number, workingHours: RadnoVreme) {
    const data = {
      naziv: naziv,
      cena: cena,
      kazneni: kazneni,
      workingHours: workingHours
    };

    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/sacuvajPromene",data);
  }

  updateStatus(naziv: string, status:string) {
    const data = {
      naziv: naziv,
      status: status
    };

    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/updateStatus",data);
  }

  dodajSliku(naziv: string, slika:string) {
    const data = {
      naziv: naziv,
      slika:slika
    };

    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajSliku",data);
  }

  akcijaProizvod(n:string, id:string, naziv:string, od:Date, doD:Date, procenat:number, fiksni:number){
    const data = {
      nazivObjekta:n, proizvodID: id, naziv: naziv, odDatum: od, doDatum: doD, procenat: procenat, fiksni: fiksni
    };
    return this.httpClient.post<Proizvod>("http://localhost:4000/objekat/akcijaProizvod", data);
  }

  aktivirajDeaktivirajAkciju(n:string, id:string, akcijaID:string, status:boolean){
    const data = {
      nazivObjekta:n, proizvodID: id, akcijaID: akcijaID, status: status
    };
    return this.httpClient.post<Proizvod>("http://localhost:4000/objekat/aktivirajDeaktivirajAkciju", data);
  }

  dodajLike(nazivObjekta: string) {
    const data = {
      nazivObjekta: nazivObjekta
    };
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajLike", data);
  }

  dodajDislike(nazivObjekta: string) {
    const data = {
      nazivObjekta: nazivObjekta
    };
    return this.httpClient.post<Objekat>("http://localhost:4000/objekat/dodajDislike", data);
  }

  izvestajPorudzbina(naziv: string, godina: number, mesec: number) {
    const data = {
      naziv: naziv,
      godina: godina,
      mesec: mesec
    };
    return this.httpClient.post("http://localhost:4000/objekat/izvestajPorudzbina", data,{responseType: 'blob'});
  }

  izvestajTeren(naziv: string, godina: number, mesec: number) {
    const data = {
      naziv: naziv,
      godina: godina,
      mesec: mesec
    };

    return this.httpClient.post("http://localhost:4000/objekat/izvestajTeren", data,{responseType: 'blob'});
  }

  uploadObjektiJson(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient.post("http://localhost:4000/objekat/upload-json", formData);
  }
}
