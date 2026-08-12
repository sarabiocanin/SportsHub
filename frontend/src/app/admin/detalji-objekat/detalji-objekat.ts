import { Component, inject, OnInit } from '@angular/core';
import { AdminService } from '../../service/admin-service';
import { SportService } from '../../service/sport-service';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../service/user-service';
import { User } from '../../models/user';

@Component({
  selector: 'app-detalji-objekat',
  imports: [FormsModule],
  templateUrl: './detalji-objekat.html',
  styleUrl: './detalji-objekat.css',
})
export class DetaljiObjekat implements OnInit{
 
  private adminService = inject(AdminService)
  private sportService = inject(SportService)
  private objekatService = inject(ObjekatService)
  private userService = inject(UserService)
  private prikazRouter = inject(Router)

  objekat = JSON.parse(localStorage.getItem("objekat")!)

  logout(){
    localStorage.clear()
    this.prikazRouter.navigate(['/admin'])
  }

  nazad(){
    localStorage.removeItem("userPrikaz")
    this.prikazRouter.navigate(['/admin'])
  }

  mojiZaposlini: User [] =[]  
  ngOnInit(): void {
    for(let i=0; i<this.objekat.zaposleni.length;i++){
      this.userService.dohvatiKorisnika(this.objekat.zaposleni[i]).subscribe(data=>{
        this.mojiZaposlini.push(data)
      })
    }
  }

  prikaziZaposlenog(z:User){
    localStorage.setItem("userPrikaz",JSON.stringify(z))
    this.prikazRouter.navigate(['/prikaz'])
  }


  imaTeren(): boolean {
    if (!this.objekat?.tereni || this.objekat.tereni.length === 0) {
      return false;
    }

    for (let t of this.objekat.tereni) {
      if ( t.kapacitet >= 4) {
        return true;
      }
    }

    return false;
  }

  messStatus = ""
  odobri(){
    this.objekatService.updateStatus(this.objekat.naziv, "odobreno").subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekat", JSON.stringify(data))
        this.messStatus = "Uspesno odobreno"
      }
    })
  }
  odbij(){
    this.objekatService.updateStatus(this.objekat.naziv, "odbijeno").subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekat", JSON.stringify(data))
        this.messStatus = "Odbijeno"
      }
    })
  }
}
