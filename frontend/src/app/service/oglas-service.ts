import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Oglas } from '../models/oglas';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root',
})
export class OglasService {

  private http = inject(HttpClient);

  dodajOglas(rezervacijaId: string, nazivObjekta: string, adresa: string, terenIme: string, sport: string, datum: Date, odVreme: string, doVreme: string, mesta: number, rezervisao: string){
    const data = {
      rezervacijaId: rezervacijaId,
      nazivObjekta: nazivObjekta,
      adresa: adresa,
      terenIme: terenIme,
      sport: sport,
      datum: datum,
      odVreme: odVreme,
      doVreme: doVreme,
      mesta: mesta,
      rezervisao: rezervisao,
      zahtevi: [],
      status: "aktivan"
    };
    return this.http.post<Oglas>('http://localhost:4000/oglasi/dodajOglas', data);
  }
  getOglasi(){
    return this.http.get<Oglas[]>('http://localhost:4000/oglasi/getOglasi');
  }

  posaljiZahtev(oglasId: string, korisnik: string){
    return this.http.post<Oglas>('http://localhost:4000/oglasi/posaljiZahtev', { oglasId, korisnik });
  }

  deaktivirajOglas(oglasId: string){
    return this.http.post<Oglas>('http://localhost:4000/oglasi/deaktivirajOglas', { oglasId });
  }

  obrisiZahtev(oglasId: string, korisnik: string){
    return this.http.post<Oglas>('http://localhost:4000/oglasi/obrisiZahtev', { oglasId, korisnik });
  }

  prihvatiZahtev(oglasId: string, korisnik: string){
    return this.http.post<Oglas>('http://localhost:4000/oglasi/prihvatiZahtev', { oglasId, korisnik });
  }

  izmeniOglas(oglasId: string, datum: Date, odVreme: string, doVreme: string){
    const data = {
      oglasId: oglasId,
      datum: datum,
      odVreme: odVreme,
      doVreme: doVreme
    };
    return this.http.post<Oglas>('http://localhost:4000/oglasi/izmeniOglas', data);
  }
}
