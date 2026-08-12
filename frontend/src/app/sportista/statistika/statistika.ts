import { Component, inject, OnInit } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { PorudzbinaService } from '../../service/porudzbina-service';
import { RezercavijaService } from '../../service/rezercavija-service';
import { Router } from '@angular/router';
import { Porudzbina } from '../../models/porudzbina';
import { Rezervacija } from '../../models/rezervacija';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-statistika',
  imports: [BaseChartDirective],
  templateUrl: './statistika.html',
  styleUrl: './statistika.css',
})
export class Statistika implements OnInit{
  
  private porudzbinaService = inject(PorudzbinaService)
  private sportistaRouter = inject(Router)
  private rezervacijaService = inject(RezercavijaService)

  user = JSON.parse(localStorage.getItem("loggedUser")!)
  mojePorudzbine: Porudzbina[] = []
  mojeRezervacije: Rezervacija[] = []
  naziviMeseci: string[] = [
    "Jan","Feb","Mar","Apr","Maj","Jun",
    "Jul","Avg","Sep","Okt","Nov","Dec"
  ];

  logout(){
    localStorage.clear()
    this.sportistaRouter.navigate(['/'])
  }

  profil(){
    this.sportistaRouter.navigate(["/profil"])
  }

  pocetna(){
    navigateToHome(this.sportistaRouter)
  }

  nazad(){
    window.history.go(-1)
  }

  ngOnInit(): void {
    this.porudzbinaService.getPorudzbinePoKorisniku(this.user.username).subscribe(data=>{
      if(data){
        this.mojePorudzbine=data;
      }
    })

    this.rezervacijaService.getRezervacijePoKorisniku(this.user.username).subscribe(data=>{
      if(data){
        this.mojeRezervacije=data;
      }
    })
  }

  isPotroseno = false;
  prikaziPotrosnju(){
    this.isPotroseno = !this.isPotroseno;
    this.ukupnaPorudzbinaPoSportu();
  }

  public barChartDataPorudzbine: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: []
  };

  ukupnaPorudzbinaPoSportu() {
    const ukupno = new Map<string, number>();
    for(let porudzbina of this.mojePorudzbine){
      if(porudzbina.status == "preuzeto"){
        const sport = porudzbina.sport;
        const cena = porudzbina.ukupnaCena;
        ukupno.set(
          sport,
          (ukupno.get(sport) ?? 0) + cena
        );
      }      
    }
    this.barChartDataPorudzbine = {
      labels: Array.from(ukupno.keys()),
      datasets: [
        {
          label: 'Ukupna potrošnja',
          data: Array.from(ukupno.values())
        }
      ]
    };
  }

  isRezervisano = false;
  prikaziRezervisano(){
    this.isRezervisano = !this.isRezervisano;
    this.rezervacijePoSportu();
  }

  public barChartDataRezervacije: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: []
  };

  private rezervacijePoSportu() {

    const statistika = new Map<string, {
      rezervisano: number,
      potvrdjeno: number
    }>();
  
    for (const rezervacija of this.mojeRezervacije) {
  
      const sport = rezervacija.sport;
  
      if (!statistika.has(sport)) {
        statistika.set(sport, {
          rezervisano: 0,
          potvrdjeno: 0
        });
      }
  
      const s = statistika.get(sport)!;
  
      // svaka rezervacija ulazi u ukupan broj rezervisanih
      s.rezervisano++;
  
      // ako je korisnik bio na treningu
      if (rezervacija.status === 'potvrdjena') {
        s.potvrdjeno++;
      }
    }
  
    const sportovi = Array.from(statistika.keys());
  
    this.barChartDataRezervacije = {
      labels: sportovi,
      datasets: [
        {
          label: 'Rezervisano',
          data: sportovi.map(s => statistika.get(s)!.rezervisano)
        },
        {
          label: 'Potvrđeno',
          data: sportovi.map(s => statistika.get(s)!.potvrdjeno)
        }
      ]
    };
  }

  isAktivnostiRezervacija = false;
  prikaziAktivnostiRezervacija(){
    this.isAktivnostiRezervacija = !this.isAktivnostiRezervacija;
    this.aktivnostiRezervacijaPoMesecu();
  }

  public lineChartDataAktivnostiRezervacija: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  aktivnostiRezervacijaPoMesecu() {
    const aktivnosti = new Map<number, number>();

    for(let rezervacija of this.mojeRezervacije){
      const mesec = new Date(rezervacija.datum).getMonth();
      aktivnosti.set(mesec, (aktivnosti.get(mesec) ?? 0) + 1);
    }
    this.lineChartDataAktivnostiRezervacija = {
      labels: this.naziviMeseci,
      datasets: [{
          label: "Aktivnosti",
          data: this.naziviMeseci.map((_, i) => aktivnosti.get(i) ?? 0)
      }]
  };
  }

  isAktivnostiPorudzbina = false;
  prikaziAktivnostiPorudzbina(){
    this.isAktivnostiPorudzbina = !this.isAktivnostiPorudzbina;
    this.aktivnostiPorudzbinaPoMesecu();
  }

  public lineChartDataAktivnostiPorudzbina: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  aktivnostiPorudzbinaPoMesecu() {
    const aktivnosti = new Map<number, number>();

    for(let porudzbina of this.mojePorudzbine){
      const mesec = new Date(porudzbina.datum).getMonth();
      aktivnosti.set(mesec, (aktivnosti.get(mesec) ?? 0) + porudzbina.ukupnaCena);
    }
    this.lineChartDataAktivnostiPorudzbina = {
      labels: this.naziviMeseci,
      datasets: [{
          label: "Aktivnosti",
          data: this.naziviMeseci.map((_, i) => aktivnosti.get(i) ?? 0)
      }]
  };
  }

}
