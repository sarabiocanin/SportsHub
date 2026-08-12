import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { Proizvod } from '../../models/objekat';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-proizvodi',
  imports: [FormsModule],
  templateUrl: './proizvodi.html',
  styleUrl: './proizvodi.css',
})
export class Proizvodi {

  private objekatService = inject(ObjekatService)
  private proizvodRouter = inject(Router)

  objekat = JSON.parse(localStorage.getItem("objekatZaposleni")!)
  dostupniSportovi: string[] = []

  ngOnInit(): void {
    this.objekatService.dostupniSportovi(this.objekat.naziv).subscribe(data=>{
      this.dostupniSportovi=data
    })
    this.objekatService.getObjekat(this.objekat.naziv).subscribe(data=>{
      this.objekat = data
    })
  }

  logout(){
    localStorage.clear()
    this.proizvodRouter.navigate(['/'])
  }

  nazad(){
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.proizvodRouter)
  }

  isForma = false
  openForma(){
    this.isForma=true
  }

  proizvod = ""
  sport = ""
  cena = 0
  zalihe = 0
  slike: string[] = []
  dodajProizvodPotuka = ""
  novProizvod(){
    if(this.proizvod == "" || this.sport == "" || this.cena == 0 || this.zalihe == 0){
      this.dodajProizvodPotuka = "Sva polja moraju biti popunjena"
      return
    }
    this.objekatService.dodajProizvod(this.objekat.naziv, this.proizvod, this.sport, this.cena, this.zalihe, this.slike).subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekatZaposleni", JSON.stringify(data))
        this.proizvod = ""
        this.sport = ""
        this.cena = 0
        this.zalihe = 0
        this.slike = []
        this.openForma()
        this.dodajProizvodPotuka = "Proizvod uspesno dodat"
      } else {
        this.dodajProizvodPotuka = "Proizvod nije dodat"
      }
    })
  }

  obrisi(proizvodID: string){
    this.objekatService.obrisiProizvod(this.objekat.naziv, proizvodID).subscribe(data=>{
      if (data) {
        this.objekat = data
        localStorage.setItem("objekatZaposleni", JSON.stringify(data))
      }
    })
  }

  uredi(p: Proizvod){
    localStorage.setItem("proizvod-uredi", JSON.stringify(p))
    this.proizvodRouter.navigate(['proizvod-uredi'])
  }

  godina = 0
  mesec = 0
  izvestajPorudzbina(){
    this.objekatService.izvestajPorudzbina(this.objekat.naziv, this.godina, this.mesec).subscribe(blob=>{
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'izvestaj_porudzbina_' + this.objekat.naziv + '_' + this.godina + '_' + this.mesec + '.pdf'
      a.click()
    })
  }
}
