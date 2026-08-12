import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../service/admin-service';
import { navigateToHome } from '../../utils/navigation';
import { Router} from '@angular/router';
import { User } from '../../models/user';
import { ObjekatService } from '../../service/objekat-service';
import { Objekat } from '../../models/objekat';
import { SportService } from '../../service/sport-service';
import { Sport } from '../../models/sport';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {

  private adminService = inject(AdminService)
  private objekatService = inject(ObjekatService)
  private sportService = inject(SportService)
  private adminRouter = inject(Router)

  password = ""
  admin:User | null = null
  message = ""

  ngOnInit(): void{
    this.admin = JSON.parse(localStorage.getItem("admin")!)
    this.init();
  }

  login(){
    this.adminService.login("admin", this.password).subscribe({
      next: (user) => {
        if (user) {
         this.admin = user
         localStorage.setItem("admin",JSON.stringify(user))
        }
      },
      error: (err) => {
        if (err.status === 401) {
          this.message = err.error.message || "Pogrešna lozinka.";
        } else if (err.status === 404) {
          this.message = err.error.message || "Korisnik ne postoji.";
        } else {
          this.message = "Greška pri logovanju. Pokušajte ponovo.";
        }
        console.error('Error:', err);
      }
    });
    this.init()
  }

  init(){
      this.getSportisti();
      this.getZaposleni();
      this.getNoviZahtevi(); 
      this.getObjekte();
      this.getSportove();
      this.getTreneri();
  }

  logout(){
    localStorage.clear()
    this.admin=null
    window.location.reload();
  }

  pocetna(){
    navigateToHome(this.adminRouter)
  }

  prikazi(u: User){
    localStorage.setItem("userPrikaz",JSON.stringify(u))
    this.adminRouter.navigate(['/prikaz'])
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
  //---------- Sportisti----------------
  sportisti: User[] = []
  getSportisti(){
    this.adminService.getSportisti().subscribe(data=>{
      if(data){
        this.sportisti=data;
      }
    })
  }

  //---------- Zaposleni----------------
  zaposleni: User[] = []
  getZaposleni(){
    this.adminService.getZaposleni().subscribe(data=>{
      if(data){
        this.zaposleni=data;
      }
    })
  }

  treneri: User[] = []
  getTreneri(){
    this.adminService.getTreneri().subscribe(data=>{
      if(data){
        this.treneri=data;
      }
    })
  }
  //---------- Novi Zahtevi----------------
  noviZahtevi: User[] = []
  getNoviZahtevi(){
    this.adminService.noviZahtevi().subscribe(data=>{
      if(data){
        this.noviZahtevi=data;
      }
    })
  }

 //----------Objekti----------------
  objekti: Objekat[] = []
  getObjekte(){
    this.objekatService.getObjekte().subscribe(data=>{
      if(data){
        this.objekti=data;
      }
    })
  }

  prikaziObjekat(o: Objekat){
    localStorage.setItem("objekat",JSON.stringify(o))
    this.adminRouter.navigate(['/prikazObjekat'])
  }

  //----------Sportovi----------------
  sportovi: Sport[] = []
  getSportove(){
    this.sportService.getSportovi().subscribe(data=>{
      if(data){
        this.sportovi=data;
      }
    })
  }

  sportNaziv = ""
  sportGreska = ""
  dodajSport(){
    this.sportService.dodajSport(this.sportNaziv).subscribe({
      next: (response) => {
        console.log('Sport added successfully:', response); 
        this.getSportove();
        this.sportNaziv=""
      },
      error: (error) => {
        console.error('Error adding sport:', error);
        this.sportGreska = error.error.message || "Greška pri dodavanju sporta.";
      }
    });
  }

  ukloniSport(naziv: string){
    this.sportService.ukloniSport(naziv).subscribe({
      next: (response) => {
        console.log('Sport removed successfully:', response); 
        this.getSportove();
      },
      error: (error) => {
        console.error('Error removing sport:', error);
      }
    }); 
  }
}