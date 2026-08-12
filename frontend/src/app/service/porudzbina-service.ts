import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Porudzbina } from '../models/porudzbina';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root',
})
export class PorudzbinaService {

  private http = inject(HttpClient)

  dodajPorudzbinu(p: Porudzbina[]){
    return this.http.post<Message>('http://localhost:4000/porudzbine/dodajPorudzbinu', p)
  }

  getPorudzbinuPoProizvodu(proizvodID: string){
    return this.http.post<Porudzbina[]>('http://localhost:4000/porudzbine/getPorudzbinuPoProizvodu/', { proizvodID: proizvodID })
  }

  getPorudzbinePoKorisniku(kupac: string){
    return this.http.post<Porudzbina[]>('http://localhost:4000/porudzbine/getPorudzbinePoKorisniku/', { kupac: kupac })
  }

  otkaziPorudzbinu(id: string){
    return this.http.post<Porudzbina[]>('http://localhost:4000/porudzbine/otkaziPorudzbinu/', { id: id })
  }

  prihvatiPorudzbinu(id: string){
    return this.http.post<Porudzbina[]>('http://localhost:4000/porudzbine/updatePorudzbina/', { id: id, status: 'preuzeto' })
  }

}
