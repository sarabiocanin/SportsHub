import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Sport } from '../models/sport';

@Injectable({
  providedIn: 'root',
})
export class SportService {

  private http = inject(HttpClient)

  getSportovi() {
    return this.http.get<Sport[]>("http://localhost:4000/sport/getSportovi");
  }

  dodajSport(naziv: string) {
    return this.http.post("http://localhost:4000/sport/dodajSport", { naziv });
  }

  ukloniSport(naziv: string) {
    return this.http.post("http://localhost:4000/sport/ukloniSport", { naziv });
  } 
}
