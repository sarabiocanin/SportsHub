import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AdminService {

    private httpClient = inject(HttpClient)

  login(u: string, p: string){
    const data={
      username: u,
      password: p,
    }
    return this.httpClient.post<any>("http://localhost:4000/admin", data)
  }

  getSportisti(){
    return this.httpClient.get<User[]>("http://localhost:4000/admin/allSportisti")
  }
  getZaposleni(){
    return this.httpClient.get<User[]>("http://localhost:4000/admin/allZaposleni")
  }

  getTreneri(){
    return this.httpClient.get<User[]>("http://localhost:4000/allTreneri")
  }

  noviZahtevi(){
    return this.httpClient.get<User[]>("http://localhost:4000/admin/noviZahtevi")
  }

  obrisiKorisnika(u: String){
    const data = {
      username: u
    }
    return this.httpClient.post("http://localhost:4000/admin/prikaz/obrisi" , data)
  }

  odobriKorisnika(u: String, s: String){
    const data = {
      username: u,
      status: s
    }
    return this.httpClient.post<User>("http://localhost:4000/admin/prikaz/odobri" , data)

  }

  sacuvajPromene(id: String,user: User){
    const data = {
      id: id,
      user: user
    }
    return this.httpClient.post<User>("http://localhost:4000/admin/prikaz/sacuvaj" , data)
  }

  promeniLozinku(u: String, p: String){
    const data = {
      username: u,
      password: p
    }

    return this.httpClient.post("http://localhost:4000/admin/prikaz/lozinka", data)
  }
  
}
