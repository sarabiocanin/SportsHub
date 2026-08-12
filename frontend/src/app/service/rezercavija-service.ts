import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Message } from '../models/message';
import { Rezervacija, RezervacijaInfo } from '../models/rezervacija';

@Injectable({
  providedIn: 'root',
})
export class RezercavijaService {

  private http = inject(HttpClient);

  rezervisi(objekatId: string, terenId: string, rezervisao: string, trener: string, sport: string, datum: Date, odVreme: string, doVreme: string, mesta: number, individualni: boolean){
    const data = {
      objekatId: objekatId,
      terenId: terenId,
      rezervisao: rezervisao,
      trener: trener,
      sport: sport,
      datum: datum,
      odVreme: odVreme,
      doVreme: doVreme,
      mesta: mesta,
      individualni: individualni,
      status: "zakazana"
    };
    return this.http.post<Rezervacija>('http://localhost:4000/rezervacije/dodajRezervaciju', data);
  }

  getRezervacijePoKorisniku(username: string){
    const data = {
      korisnik: username
    };
    return this.http.post<Rezervacija[]>('http://localhost:4000/rezervacije/rezervacijePoKorisniku', data);
  }

  rezervacijePoTerenu(terenId: string){
    const data = {
      terenId: terenId
    };
    return this.http.post<Rezervacija[]>('http://localhost:4000/rezervacije/rezervacijePoTerenu', data);
  }

  rezervacijePoObjektu(objekatId: string){
    const data = {
      objekatId: objekatId
    };
    return this.http.post<Rezervacija[]>('http://localhost:4000/rezervacije/rezervacijePoObjektu', data);
  }

  getRezervacijaInfo(rezervacijaId: string){
    const data = {
      rezervacijaId: rezervacijaId
    };
    return this.http.post<RezervacijaInfo>('http://localhost:4000/rezervacije/getRezervacijaInfoID', data);
  }

  promeniStatusRezervacije(rezervacijaId: string, status: string){
    const data = {
      rezervacijaId: rezervacijaId,
      status: status
    };
    return this.http.post<Rezervacija>('http://localhost:4000/rezervacije/promeniStatusRezervacije', data);
  }

  promeniRezervaciju(rezervacijaId: string, datum: Date, odVreme: string, doVreme: string){
    const data = {
      rezervacijaId: rezervacijaId,
      datum: datum,
      odVreme: odVreme,
      doVreme: doVreme
    };
    return this.http.post<Rezervacija>('http://localhost:4000/rezervacije/promeniRezervaciju', data);
  }

  kazneni(objekatId: string, rezervisao: string){
    const data = {
      objekatId: objekatId,
      rezervisao: rezervisao
    };
    return this.http.post<{kazneni: number}>('http://localhost:4000/rezervacije/kazneni', data);
  }

  brPotvrdjenihPoObjektu(objekatId: string, rezervisao: string){
    const data = {
      objekatId: objekatId,
      rezervisao: rezervisao
    };
    return this.http.post<{brPotvrdjenih: number}>('http://localhost:4000/rezervacije/brPotvrdjenihPoObjektu', data);
  }

  zauzetostTerenaDanas(objekatId: string, terenId: string, datum: Date){
    const data = {
      objekatId: objekatId,
      terenId: terenId,
      datum: datum
    };
    return this.http.post<{zauzetost: number}>('http://localhost:4000/rezervacije/zauzetostTerenaDanas', data);
  }
  
}
