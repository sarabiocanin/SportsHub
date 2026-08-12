import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { Teren } from '../../models/objekat';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-tereni',
  imports: [FormsModule],
  templateUrl: './tereni.html',
  styleUrl: './tereni.css',
})
export class Tereni implements OnInit{

  private objekatService = inject(ObjekatService)
  private objekatRouter = inject(Router)

  objekat = JSON.parse(localStorage.getItem("objekatZaposleni")!)
  dostupniSportovi: string[] = []

  ngOnInit(): void {
    this.objekatService.dostupniSportovi(this.objekat.naziv).subscribe(data=>{
      this.dostupniSportovi=data
    })
  }

  logout(){
    localStorage.clear()
    this.objekatRouter.navigate(['/'])
  }

  nazad(){
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.objekatRouter)
  }

  isForma = false
  openForma(){
    this.isForma=true
  }

  ime=""
  tip=""
  kapacitet=0
  opis=""
  sport = ""
  novTerenPotuka=""
  novTeren(){
    this.objekatService.dodajTeren(this.objekat.naziv, this.ime, this.tip, this.kapacitet, this.opis, this.sport).subscribe(data => {
      if (data) {
        this.objekat = data
        this.ime = ""
        this.tip = ""
        this.kapacitet = 0
        this.opis = ""
        this.sport = ""
        this.openForma()
        localStorage.setItem("objekatZaposleni", JSON.stringify(data))
        this.novTerenPotuka = "Uspesno dodat teren"
      } else {
        this.novTerenPotuka = "Teren nije dodat"
      }
    })
  }

  uredi(t: Teren){
    this.objekatService.urediTeren(this.objekat.naziv, t._id, t.ime, t.tip, t.kapacitet, t.opis, t.sport).subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekatZaposleni", JSON.stringify(data))
      }
    })
  }

  obrisi(terenID: string){
    this.objekatService.obrisiTeren(this.objekat.naziv, terenID).subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekatZaposleni", JSON.stringify(data))
      }
    })
  }

  godina = 0
  mesec = 0
  izvestajTeren(){
    this.objekatService.izvestajTeren(this.objekat.naziv, this.godina, this.mesec).subscribe(blob=>{
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'izvestaj_teren_' + this.objekat.naziv + '_' + this.godina + '_' + this.mesec + '.pdf'
      a.click()
    })
  }
}
