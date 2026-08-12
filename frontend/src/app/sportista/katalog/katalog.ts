import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ObjekatService } from '../../service/objekat-service';
import { SportService } from '../../service/sport-service';
import { Sport } from '../../models/sport';
import { navigateToHome } from '../../utils/navigation';
import { Proizvod } from '../../models/objekat';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Porudzbina } from '../../models/porudzbina';

@Component({
  selector: 'app-katalog',
  imports: [FormsModule, DatePipe],
  templateUrl: './katalog.html',
  styleUrl: './katalog.css',
})
export class Katalog implements OnInit{

  private objekatService = inject(ObjekatService)
  private sportService = inject(SportService)
  private katalogRouter = inject(Router)

  user = JSON.parse(localStorage.getItem("loggedUser")!)

  sportovi: Sport[] = []
  proizvodiSvi: Proizvod[] = []
  proizvodi: Proizvod[] = []
  porudzbine: Omit<Porudzbina, '_id'>[] = []

  ngOnInit(): void {
    const saved = localStorage.getItem('korpa')
    if (saved) {
      this.porudzbine = JSON.parse(saved)
    }

    this.sportService.getSportovi().subscribe(data=>{
      this.sportovi = data
    })
    this.objekatService.getProizvodi().subscribe(data=>{
      this.proizvodiSvi = data
      this.proizvodi = this.proizvodiSvi
    })
  }

  logout(){
    localStorage.clear()
    this.katalogRouter.navigate(['/'])
  }

  nazad(){
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.katalogRouter)
  }

  profil(){
    this.katalogRouter.navigate(['/profil'])
  }

  private galleryState: Record<string, { startIndex: number }> = {};

  private getGalleryState(proizvodId: string) {
    if (!this.galleryState[proizvodId]) {
      this.galleryState[proizvodId] = { startIndex: 0 };
    }
    return this.galleryState[proizvodId];
  }

  getCurrentSlika(slike: string[], proizvodId: string): string {
    const state = this.getGalleryState(proizvodId);
    return slike[state.startIndex] ?? '';
  }

  next(slike: string[], proizvodId: string) {
    const state = this.getGalleryState(proizvodId);
    if (state.startIndex < slike.length - 1) {
      state.startIndex++;
    } else {
      state.startIndex = 0;
    }
  }

  prev(slike: string[], proizvodId: string) {
    const state = this.getGalleryState(proizvodId);
    if (state.startIndex > 0) {
      state.startIndex--;
    } else {
      state.startIndex = slike.length - 1;
    }
  }

  selectedSport = ""
  pretrazi() {
    if(this.selectedSport === "") {
      this.proizvodi = this.proizvodiSvi
      return
    }
    this.proizvodi = this.proizvodiSvi.filter(p=>p.sport === this.selectedSport)
  }

  kolicine: Record<string, number> = {};

  isAkcijaAktivna(a: { status: boolean; odDatum: Date | string; doDatum: Date | string }): boolean {
    if (a.status !== true) return false;
    const danas = new Date();
    danas.setHours(0, 0, 0, 0);
    const od = new Date(a.odDatum);
    od.setHours(0, 0, 0, 0);
    const doD = new Date(a.doDatum);
    doD.setHours(23, 59, 59, 999);
    return danas >= od && danas <= doD;
  }

  getNovaCena(p: Proizvod): number {
    const aktivna = p.akcije.find(a => this.isAkcijaAktivna(a));
    if (!aktivna) return p.cena;
    if (aktivna.procenat > 0) {
      return p.cena - (p.cena * aktivna.procenat / 100);
    }
    return p.cena - aktivna.fiksni;
  }

  private saveKorpa() {
    localStorage.setItem('korpa', JSON.stringify(this.porudzbine))
  }

  naruciProizvod(p: Proizvod) {
    const kolicina = this.kolicine[p._id] || 0
    if (kolicina <= 0 || kolicina > p.zalihe) return

    const cena = this.getNovaCena(p)
    const postojeca = this.porudzbine.find(x => x.proizvodId === p._id)
    if (postojeca) {
      postojeca.kolicina += kolicina
      postojeca.cena = cena
      postojeca.ukupnaCena = postojeca.cena * postojeca.kolicina
    } else {
      this.porudzbine.push({
        kupac: this.user.username,
        proizvodId: p._id,
        proizvodNaziv: p.naziv,
        kolicina,
        cena,
        ukupnaCena: cena * kolicina,
        datum: new Date(),
        status: "naruceno",
        sport: p.sport,
      })
    }
    this.kolicine[p._id] = 0
    this.saveKorpa()
  }

  korpa() {
    this.saveKorpa()
    this.katalogRouter.navigate(['/korpa']);
  }

}
