import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { navigateToHome } from '../../utils/navigation';
import { DatePipe } from '@angular/common';
import { Akcija } from '../../models/objekat';

@Component({
  selector: 'app-proizvod-uredi',
  imports: [FormsModule, DatePipe],
  templateUrl: './proizvod-uredi.html',
  styleUrl: './proizvod-uredi.css',
})
export class ProizvodUredi {

  private objekatService = inject(ObjekatService)
  private proizvodRouter = inject(Router)

  objekat = JSON.parse(localStorage.getItem("objekatZaposleni")!)
  proizvod= JSON.parse(localStorage.getItem("proizvod-uredi")!)
  dostupniSportovi: string[] = []
  slike: string[] = []

  ngOnInit(): void {
    this.objekatService.dostupniSportovi(this.objekat.naziv).subscribe(data=>{
      this.dostupniSportovi=data
      this.slike = this.proizvod.slike || [];
      this.setVisibleCount();
      this.updateView();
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

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  urediProizvodPoruka = ""

  urediProizvod(){
    this.objekatService.urediProizvod(this.objekat.naziv, this.proizvod._id, this.proizvod.naziv, this.proizvod.sport, this.proizvod.cena, this.proizvod.zalihe).subscribe(data=>{
      this.urediProizvodPoruka = "Proizvod je uspešno uredjen"
      this.proizvod=data
      localStorage.setItem("proizvod-uredi", JSON.stringify(this.proizvod))
    }, error=>{
      this.urediProizvodPoruka = "Greška pri uredjivanju proizvoda"
    })
  }

  //------GALERIJA------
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

  dodajSlikuProizvod(){
    if(this.slika != ""){
      this.slikaPoruka = ""
      this.objekatService.dodajSlikuProizvod(this.objekat.naziv, this.proizvod._id, this.slika).subscribe({
        next: (data) => {
          if (data) {
            this.proizvod = data
            localStorage.setItem("proizvod-uredi", JSON.stringify(this.proizvod))
            this.slike = this.proizvod.slike || []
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

  obrisiSlikuProizvod(slika: string){
    this.objekatService.obrisiSlikuProizvod(this.objekat.naziv, this.proizvod._id, slika).subscribe({
      next: (data) => {
        if (data) {
          this.proizvod = data
          localStorage.setItem("proizvod-uredi", JSON.stringify(this.proizvod))
          this.slike = this.proizvod.slike || []
          this.updateView()
          this.slikaPoruka = "Slika uspesno obrisana"
        }
      },
      error: () => {
        this.slikaPoruka = "Doslo je do greške prilikom brisanja slike"
      }
    })
  }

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

//------AKCIJA------

  akcijaNaziv = ""
  private toDateInputValue(d = new Date()): string {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }
  od = this.toDateInputValue()
  do = this.toDateInputValue()
  procenat = 0
  fiksni = 0
  akcijaPoruka = ""
  akcija(){
    if(this.akcijaNaziv == "" || this.od == null || this.do == null || this.od > this.do)
      if(this.procenat == 0 && this.fiksni == 0){
      this.akcijaPoruka = "Popunite polja za akciju. Dodajte ili procenat ili fiksni popust"
      return
    }
    this.objekatService.akcijaProizvod(
      this.objekat.naziv,
      this.proizvod._id,
      this.akcijaNaziv,
      new Date(this.od + 'T00:00:00'),
      new Date(this.do + 'T00:00:00'),
      this.procenat,
      this.fiksni
    ).subscribe(data=>{
      this.akcijaPoruka = "Akcija uspešno dodata"
      this.proizvod = data
      localStorage.setItem("proizvod-uredi", JSON.stringify(this.proizvod))
      this.slike = this.proizvod.slike || []
      this.updateView()
    }, error=>{
      this.akcijaPoruka = "Greška pri dodavanju akcije"
    })
  }

  aktivirajDeaktivirajAkciju(akcija: Akcija){
    this.objekatService.aktivirajDeaktivirajAkciju(this.objekat.naziv, this.proizvod._id, akcija._id, !akcija.status).subscribe(data=>{
      this.akcijaPoruka = "Akcija uspesno aktivirana/deaktivirana"
      this.proizvod = data
      localStorage.setItem("proizvod-uredi", JSON.stringify(this.proizvod))
      this.slike = this.proizvod.slike || []
      this.updateView()
    }, error=>{
      this.akcijaPoruka = "Greška pri aktiviranju/deaktiviranju akcije"
    })
  }
}

