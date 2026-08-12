import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { ObjekatService } from '../service/objekat-service';
import { Objekat, TopAkcija } from '../models/objekat';
import { SportService } from '../service/sport-service';
import { navigateToHome } from '../utils/navigation';
import { Sport } from '../models/sport';

@Component({
  selector: 'app-homepage',
  imports: [FormsModule, CommonModule, DatePipe],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage implements OnInit{

  private objekatService = inject(ObjekatService)
  private sportService = inject(SportService)
  private homeRouter = inject(Router)

  user = JSON.parse(localStorage.getItem("loggedUser")!)

  topObjekti: Objekat[] = []
  topAkcije: TopAkcija[] = []
  gradovi: string[] = []
  sportovi: Sport[] = []


  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem("loggedUser")!)
    this.objekatService.topObjekti().subscribe(data=>{
      if(data){
        this.topObjekti=data;
      }
    })
    this.objekatService.gradovi().subscribe(data=>{
      if(data){
        this.gradovi=data;
      }
    })
    this.sportService.getSportovi().subscribe(data=>{
      if(data){
        this.sportovi=data;
      }
    })
    this.objekatService.getObjekte().subscribe(data=>{
      if(data){
        this.pronadjeniObjekti=data;
      }
    })
    this.objekatService.topAkcije().subscribe(data=>{
      if(data){
        this.topAkcije = data;
      }
    })
  }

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
  
  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  login(){
    this.homeRouter.navigate(["/login"])
  }

  pocetna(){
    navigateToHome(this.homeRouter)
  }

  register(){
   this.homeRouter.navigate(["/register"])
  }

  selectedGrad = ""
  selectedTip = ""
  selectedNaziv = ""
  selectedSport = ""
  pronadjeniObjekti: Objekat[] =[]
  pretrazi(){
    this.objekatService.pronadjiObjekat(this.selectedNaziv, this.selectedGrad, this.selectedSport, this.selectedTip).subscribe(data=>{
      this.pronadjeniObjekti=data;
    })
  }

  sortAsc = true;

  sortirajPoNazivu() {
    this.pronadjeniObjekti.sort((a, b) => {
      const rezultat = a.naziv.localeCompare(
        b.naziv,
        'sr',
        { sensitivity: 'base' }
      );

      return this.sortAsc ? rezultat : -rezultat;
    });

    this.sortAsc = !this.sortAsc;
  }
  sortirajPoGradu() {
    this.pronadjeniObjekti.sort((a, b) => {
      const rezultat = a.adresa.localeCompare(
        b.naziv,
        'sr',
        { sensitivity: 'base' }
      );

      return this.sortAsc ? rezultat : -rezultat;
    });

    this.sortAsc = !this.sortAsc;
  }
  detalji(objekat:Objekat){
    localStorage.setItem("objekatSportista",JSON.stringify(objekat))
      this.homeRouter.navigate(['/objekatDetalji'])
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

}
