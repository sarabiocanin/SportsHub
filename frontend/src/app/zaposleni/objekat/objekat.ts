import { Component, inject, OnInit } from '@angular/core';
import { ObjekatService } from '../../service/objekat-service';
import { SportService } from '../../service/sport-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Teren } from '../../models/objekat';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-objekat',
  imports: [FormsModule],
  templateUrl: './objekat.html',
  styleUrl: './objekat.css',
})
export class Objekat implements OnInit{

  private objekatService = inject(ObjekatService)
  private objekatRouter = inject(Router)

  objekat = JSON.parse(localStorage.getItem("objekatZaposleni")!) 

  dostupniSportovi: string[] = []

  private defaultWorkingHours() {
    return {
      pon: { open: '', close: '' },
      uto: { open: '', close: '' },
      sre: { open: '', close: '' },
      cet: { open: '', close: '' },
      pet: { open: '', close: '' },
      sub: { open: '', close: '' },
      ned: { open: '', close: '' }
    };
  }

  private ensureWorkingHours() {
    if (!this.objekat.workingHours) {
      this.objekat.workingHours = this.defaultWorkingHours();
    }
  }

  ngOnInit(): void {
    this.ensureWorkingHours();

    this.objekatService.dostupniSportovi(this.objekat.naziv).subscribe(data=>{
      this.dostupniSportovi=data
    })

    this.objekatService.getObjekat(this.objekat.naziv).subscribe(data => {
      if (!data) return;
      this.objekat = data;
      this.ensureWorkingHours();
      localStorage.setItem("objekatZaposleni", JSON.stringify(this.objekat))
      this.slike = this.objekat.slike || [];
      this.setVisibleCount();
      this.updateView();
    });
  }

  logout(){
    localStorage.clear()
    this.objekatRouter.navigate(['/'])
  }

  nazad(){
    localStorage.removeItem("objekatZaposleni")
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.objekatRouter)
  }

  isForma = false
  openForma(){
    this.isForma=true
  }


  promenePoruka = ""

  sacuvajPromene(){
    this.promenePoruka = ""
    this.objekatService.sacuvajPromene(this.objekat.naziv, this.objekat.cena, 
      this.objekat.kazneni, this.objekat.workingHours).subscribe({
        next: (data) => {
          if (data) {
            this.objekat = data
            localStorage.setItem("objekatZaposleni", JSON.stringify(data))
            this.promenePoruka = "Promene uspesno sacuvane"
          } else {
              this.promenePoruka = "Doslo je do greske prilikom cuvanja promena"
          }
        },
        error: () => {
          this.promenePoruka = "Doslo je do greske prilikom cuvanja promena"
        }
      })
  }

  prikaziTerene(){
    this.objekatRouter.navigate(['tereni'])
  }

  prikaziProizvode(){
    this.objekatRouter.navigate(['proizvodi'])
  }

slika = "";
slikaPoruka = "";

onFileSelect(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];

  if (!file) return;

  const maxSize = 5 * 1024 * 1024; // 5 MB

  if (file.size > maxSize) {
    this.slika = "";
    this.slikaPoruka = "Slika je prevelika (maksimalno 5 MB).";
    return;
  }

  const allowedMimeType = [
    "image/png",
    "image/jpeg",
    "image/jpg"
  ];

  if (!allowedMimeType.includes(file.type)) {
    this.slika = "";
    this.slikaPoruka = "Dozvoljeni su samo JPG i PNG fajlovi.";
    return;
  }

  this.slikaPoruka = "";

  const reader = new FileReader();
  reader.onload = () => {
    this.slika = reader.result as string;
  };
  reader.readAsDataURL(file);
}

  dodajSliku(){
    if(this.slika != ""){
      this.slikaPoruka = ""
      this.objekatService.dodajSliku(this.objekat.naziv, this.slika).subscribe({
        next: (data) => {
          if (data) {
            this.objekat = data
            localStorage.setItem("objekatZaposleni", JSON.stringify(data))
            this.slike = data.slike || []
            this.slika = ""
            this.updateView()
            this.slikaPoruka = "Slika uspesno dodata"
          } else {
            this.slikaPoruka = "Format ili velicina slike nije dobra"
          }
        },
        error: () => {
          this.slikaPoruka = "Doslo je do greške prilikom dodavanja slike"
        }
      })
    } else {
      this.slikaPoruka = "Izaberite sliku"
    }
  }

  obrisiSliku(slika: string){
    this.objekatService.obrisiSliku(this.objekat.naziv, slika).subscribe({
      next: (data) => {
        if (data) {
          this.objekat = data
          localStorage.setItem("objekatZaposleni", JSON.stringify(data))
          this.slike = data.slike || []
          this.updateView()
          this.slikaPoruka = "Slika uspesno obrisana"
        }
      },
      error: () => {
        this.slikaPoruka = "Doslo je do greške prilikom brisanja slike"
      }
    })
  }

slike: string[] = [];

startIndex = 0;
visibleCount = 4;

currentSlike: string[] = [];

setVisibleCount() {
  const width = window.innerWidth;

  if (width < 600) {
    this.visibleCount = 1;
  } else if (width < 900) {
    this.visibleCount = 2;
  } else if (width < 1200) {
    this.visibleCount = 3;
  } else {
    this.visibleCount = 4;
  }
  if (this.startIndex > this.slike.length - this.visibleCount) {
    this.startIndex = Math.max(this.slike.length - this.visibleCount, 0);
  }
}

updateView() {
  this.currentSlike = this.slike.slice(
    this.startIndex,
    this.startIndex + this.visibleCount
  );
}

next() {
  if (this.startIndex + this.visibleCount < this.slike.length) {
    this.startIndex++;
  } else {
    this.startIndex = 0;
  }
  this.updateView();
}

prev() {
  if (this.startIndex > 0) {
    this.startIndex--;
  } else {
    this.startIndex = Math.max(this.slike.length - this.visibleCount, 0);
  }
  this.updateView();
}
}
