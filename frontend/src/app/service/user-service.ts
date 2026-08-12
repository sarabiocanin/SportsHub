import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Message } from '../models/message';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private httpClient = inject(HttpClient)

  login(u: string, p: string){
    const data={
      username: u,
      password: p,
    }
    return this.httpClient.post<any>("http://localhost:4000/login", data)
  }

  register(k: string, l: string, i: string, p: string, m:string, kon: string, t:string,ph:string, s: string, sport: Array<String>, tr:boolean){
    const data={
      username: k,
      password: l,
      firstname: i,
      lastname: p,
      mail: m,
      phone: kon,
      type: t,
      photo:ph,
      status: s,
      sports: sport,
      trener: tr
    }
    return this.httpClient.post<any>("http://localhost:4000/register", data)
  }

  dohvatiKorisnika(u: string){
    const data = { username: u}
    return this.httpClient.post<User>("http://localhost:4000/dohvatiKorisnika", data)
  }

  zahtev(u: string, m: string){
    const data = {
      username: u,
      mail: m
    }
    console.log(data)
    return this.httpClient.post<User>("http://localhost:4000/lozinka/zahtev", data)
  }
  
  promeniLozinku(u: String, p: String){
    const data = {
      username: u,
      password: p
    }

    return this.httpClient.post("http://localhost:4000/lozinka/zahtev/promeni", data)
  }

  sacuvajPromene(id: String,user: User){
    const data = {
      id: id,
      user: user
    }
    return this.httpClient.post("http://localhost:4000/profil/sacuvaj" , data)
  }

}

