import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Porudzbina } from '../../models/porudzbina';
import { PorudzbinaService } from '../../service/porudzbina-service';
import { navigateToHome } from '../../utils/navigation';
import { ObjekatService } from '../../service/objekat-service';
import { firstValueFrom, forkJoin, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-korpa',
  imports: [],
  templateUrl: './korpa.html',
  styleUrl: './korpa.css',
})
export class Korpa {

  private korpaRouter = inject(Router)
  private porudzbinaService = inject(PorudzbinaService)
  private objekatService = inject(ObjekatService)

  porudzbine: Omit<Porudzbina, '_id'>[] = JSON.parse(localStorage.getItem('korpa') || '[]')
  user = JSON.parse(localStorage.getItem('loggedUser')!)

  logout(){
    localStorage.clear()
    this.korpaRouter.navigate(['/'])
  }

  nazad(){
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.korpaRouter)
  }

  profil(){
    this.korpaRouter.navigate(['/profil'])
  }

  ukupnaCena(): string {
    return this.porudzbine
      .reduce((acc, p) => acc + p.ukupnaCena, 0)
      .toFixed(2);
  }

  porudzbinaPoruka = ""
  async naruci() {

    if (this.porudzbine.length === 0) return;
  
    const zaSlanje = this.porudzbine.map(p => ({
      ...p,
      kupac: this.user.username,
      datum: new Date(),
      status: "naruceno"
    })) as Porudzbina[];
  
    try {
  
      for (let i = 0; i < zaSlanje.length; i++) {
  
        const p = zaSlanje[i];
  
        const proizvod = await firstValueFrom(
          this.objekatService.getProizvod(p.proizvodId)
        );
  
        if (!proizvod || proizvod.zalihe < p.kolicina) {
          throw new Error(`Nema dovoljno zaliha za ${p.proizvodNaziv}`);
        }
  
        await firstValueFrom(
          this.objekatService.urediProizvod(
            "",
            proizvod._id,
            proizvod.naziv,
            proizvod.sport,
            proizvod.cena,
            proizvod.zalihe - p.kolicina
          )
        );
      }
  
      const response = await firstValueFrom(
        this.porudzbinaService.dodajPorudzbinu(zaSlanje)
      );
  
      this.porudzbinaPoruka = response.message;
      this.porudzbine = [];
      localStorage.removeItem("korpa");
  
    } catch (err: any) {
  
      this.porudzbinaPoruka =
        err.message || "Greska pri narucivanju";
  
      console.log(err);
    }
  }

  ukloni(index: number){
    this.porudzbine.splice(index, 1)
    localStorage.setItem('korpa', JSON.stringify(this.porudzbine))
  }
}
