import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../service/admin-service';
import { Router } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { SportService } from '../../service/sport-service';
import { Sport } from '../../models/sport';
import { ObjekatService } from '../../service/objekat-service';
import { Objekat } from '../../models/objekat';

@Component({
  selector: 'app-prikaz',
  imports: [FormsModule],
  templateUrl: './prikaz.html',
  styleUrl: './prikaz.css',
})
export class Prikaz implements OnInit{

  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem("userPrikaz")!)
    this.sportService.getSportovi().subscribe(data => {
      if (data) {
        this.sportovi = data.map((sport: any) => sport.naziv);
      }
    });
    this.resetSportsSelection();
    if(this.user.type == "zaposleni"){
      this.objekatService.mojiObjekti(this.user.username).subscribe(data=>
        this.zaposleniObjekti = data
      )

    }
  }

  private adminService = inject(AdminService)
  private sportService = inject(SportService)
  private objekatService = inject(ObjekatService)
  private prikazRouter = inject(Router)

  user = JSON.parse(localStorage.getItem("userPrikaz")!)
  id = this.user.username
  pass = ""
  potvrda = ""
  zaposleniObjekti: Objekat [] = []


  logout(){
    localStorage.clear()
    this.prikazRouter.navigate(['/admin'])
  }

  nazad(){
    localStorage.removeItem("userPrikaz")
    window.history.go(-1)
  }

  obrisi(){
    this.adminService.obrisiKorisnika(this.user.username).subscribe(msg =>{
      this.nazad();
    })
  }

  messOdobri = ""
  odobri(){
    this.adminService.odobriKorisnika(this.user.username, "odobreno").subscribe({
      next: (data) => {
        if (data) {
          this.user = data
          localStorage.setItem("userPrikaz", JSON.stringify(data))
          this.messOdobri = "Nalog odobren"
        } else {
          this.messOdobri = "Nalog nije odobren"
        }
      },
      error: () => {
        this.messOdobri = "Doslo je do greske prilikom odobravanja"
      }
    })
  }
  odbij(){
    this.adminService.odobriKorisnika(this.user.username, "odbijeno").subscribe({
      next: (data) => {
        if (data) {
          this.user = data
          localStorage.setItem("userPrikaz", JSON.stringify(data))
          this.messOdobri = "Nalog odbijen"
        } else {
          this.messOdobri = "Nalog nije odbijen"
        }
      },
      error: () => {
        this.messOdobri = "Doslo je do greske prilikom odbijanja"
      }
    })
  }

  messSacuvaj = ""
  sacuvaj(){
    if(this.sportsNovi.length > 0){ 
      this.user.sports = this.sportsNovi
    }
    this.adminService.sacuvajPromene(this.id, this.user).subscribe(data=>{
      this.messSacuvaj = "Promene su sacuvane"
      localStorage.setItem("userPrikaz",JSON.stringify(this.user))
      window.location.reload()
    })
  }

  proveriLozinku(lozinka: string): string[] {
    const greske: string[] = [];

    if (!/^[A-Za-z]/.test(lozinka)) greske.push("Lozinka mora početi slovom.");
    if (lozinka.length < 8 || lozinka.length > 12) greske.push("Lozinka mora imati između 8 i 12 karaktera.");
    if (!/[A-Z]/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedno veliko slovo.");
    if (!/\d/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedan broj.");
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedan specijalni znak.");

    return greske;
  }

  get porukeLozinke(): string[] {
    return this.proveriLozinku(this.pass);
  }

  messLoz = ""
  promeniLozinku(){
    this.adminService.promeniLozinku(this.user.username, this.pass).subscribe(data=>{
      this.messLoz = "Lozinka uspesno promenjena"
      localStorage.setItem("userPrikaz",JSON.stringify(this.user))
    })
  }
   /* ---------- DUGME ---------- */
  get dugmeOmoguceno(): boolean {
    return this.porukeLozinke.length === 0;
  }

   /* ---------- SLIKA ---------- */
  onFileSelect(event: Event){
    const file = (event.target as HTMLInputElement).files?.[0];
    const allowedMimeType = ["image/png", "image/jpeg", "image/jpg"]
    if (file && allowedMimeType.includes(file.type)){
      const reader = new FileReader();
      reader.onload = () => {
        this.user.photo = reader.result as string;
      }
      reader.readAsDataURL(file);
    }
  }

     /* ---------- SPORTS ---------- */
sportovi: string[] = [];

sportsNovi: string[] = [];

sportMess = "";

resetSportsSelection() {
  this.sportsNovi = []; // dropdown kreće bez selekcije
}

toggleSport(sport: string) {
  this.sportMess = "";

  if (this.sportsNovi.includes(sport)) {
    this.sportsNovi = this.sportsNovi.filter(s => s !== sport);
  } else {
    if (this.sportsNovi.length < 5) {
      this.sportsNovi.push(sport);
    } else {
      this.sportMess = "Možete izabrati maksimalno 5 sportova";
    }
  }
}

detaljiObjekti(n: Objekat){
  localStorage.setItem("objekat",JSON.stringify(n))
  this.prikazRouter.navigate(['/prikazObjekat'])
}
}
