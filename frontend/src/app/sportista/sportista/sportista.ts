import { Component, inject, OnInit } from '@angular/core';
import { ObjekatService } from '../../service/objekat-service';
import { SportService } from '../../service/sport-service';
import { Router } from '@angular/router';
import { Sport } from '../../models/sport';
import { Objekat, Proizvod } from '../../models/objekat';
import { FormsModule } from '@angular/forms';
import { navigateToHome } from '../../utils/navigation';
import { DatePipe } from '@angular/common';
import { Porudzbina } from '../../models/porudzbina';
import { PorudzbinaService } from '../../service/porudzbina-service';
import { RezercavijaService } from '../../service/rezercavija-service';
import { Rezervacija, RezervacijaInfo } from '../../models/rezervacija';
import { OglasService } from '../../service/oglas-service';
import { Oglas } from '../../models/oglas';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-sportista',
  imports: [FormsModule, DatePipe],
  templateUrl: './sportista.html',
  styleUrl: './sportista.css',
})
export class Sportista implements OnInit{

  private objekatService = inject(ObjekatService)
  private sportService = inject(SportService)
  private porudzbinaService = inject(PorudzbinaService)
  private sportistaRouter = inject(Router)
  private rezervacijaService = inject(RezercavijaService)
  private oglasService = inject(OglasService)

  user = JSON.parse(localStorage.getItem("loggedUser")!)
  gradovi: string[] = []
  sportovi: Sport[] = []
  mojePorudzbine: Porudzbina[] = []
  mojeRezervacije: Rezervacija[] = []
  mojeRezervacijeInfo: RezervacijaInfo[] = []
  oglasiRezervacije: Oglas[] = []
  objekti: Objekat[] = []

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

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
    this.objekatService.getObjekte().subscribe(data=>
    {
      this.objekti=data;
      this.pronadjeniObjekti=data
    }
    )
    this.porudzbinaService.getPorudzbinePoKorisniku(this.user.username).subscribe(data=>{
      if(data){
        this.mojePorudzbine=data;
      }
    })
    this.rezervacijaService.getRezervacijePoKorisniku(this.user.username).subscribe(data=>{
      if(data){
        this.mojeRezervacije=data;
        for(let rezervacija of this.mojeRezervacije){
          this.rezervacijaService.getRezervacijaInfo(rezervacija._id).subscribe(data=>{
            if(data){
              this.mojeRezervacijeInfo.push(data);
            }
          })
        }
      }
    })
    this.oglasService.getOglasi().subscribe(data=>{
      if(data){
        this.oglasiRezervacije=data;
      }
    })
  }

  selectedGrad = ""
  selectedTip = ""
  selectedNaziv = ""
  selectedSport = ""
  pronadjeniObjekti: Objekat[] =[]
  samoSlobodniTereniDanas = false;
  private vremeUMinutima(vreme: string): number {
    const [sati, minuti] = vreme.split(":").map(Number);
    return sati * 60 + minuti;
  }

  pretrazi(){

    this.pronadjeniObjekti = [];
  
    this.objekatService.pronadjiObjekat(
      this.selectedNaziv,
      this.selectedGrad,
      this.selectedSport,
      this.selectedTip
    ).subscribe(data=>{
  
      if(!this.samoSlobodniTereniDanas){
        this.pronadjeniObjekti = data;
        return;
      }
  
  
      const danas = new Date();
  
      const dani = [
        "ned",
        "pon",
        "uto",
        "sre",
        "cet",
        "pet",
        "sub"
      ];
  
      const dan = dani[danas.getDay()];
  
  
      data.forEach(objekat => {
  
        const radnoVreme = objekat.workingHours[dan as keyof typeof objekat.workingHours];
  
        if(!radnoVreme){
          return;
        }
  
        const maxSlot =
          (this.vremeUMinutima(radnoVreme.close) -
          this.vremeUMinutima(radnoVreme.open)) / 60;
  
  
        const provereTerena = objekat.tereni.map(teren =>
          this.rezervacijaService.zauzetostTerenaDanas(
            objekat._id,
            teren._id,
            danas
          )
        );
  
  
        forkJoin(provereTerena).subscribe(rezultati=>{
  
          const imaSlobodanTeren = rezultati.some(
            data => data.zauzetost < maxSlot
          );
  
  
          if(imaSlobodanTeren){
            this.pronadjeniObjekti.push(objekat);
          }
  
        });
  
      });
  
    });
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

  sortirajPoNazivuRezervacije() {
    this.mojeRezervacijeInfo.sort((a, b) => {
      const rezultat = a.objekatNaziv.localeCompare(
        b.objekatNaziv,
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

  sortirajPoGraduRezervacije() {
    this.mojeRezervacijeInfo.sort((a, b) => {
      const rezultat = a.adresa.localeCompare(
        b.adresa,
        'sr',
        { sensitivity: 'base' }
      );

      return this.sortAsc ? rezultat : -rezultat;
    });

    this.sortAsc = !this.sortAsc;
  }

  sortirajPoDatumu() {
    this.mojeRezervacijeInfo.sort((a, b) => {
      const rezultat =
        new Date(a.rezervacija.datum).getTime() -
        new Date(b.rezervacija.datum).getTime();
  
      return this.sortAsc ? rezultat : -rezultat;
    });
  
    this.sortAsc = !this.sortAsc;
  }

  detalji(objekat:Objekat){
    localStorage.setItem("objekatSportista",JSON.stringify(objekat))
      this.sportistaRouter.navigate(['/objekatDetalji'])
  }
  katalog(){
    this.sportistaRouter.navigate(['/katalog'])
  }

  korpa(){
    this.sportistaRouter.navigate(['/korpa'])
  }

  proizvod: Proizvod | null = null
  otkazi(porudzbinaID: string, proizvodID: string, kol:number){
    this.porudzbinaService.otkaziPorudzbinu(porudzbinaID).subscribe(()=>{
      this.porudzbinaService.getPorudzbinePoKorisniku(this.user.username).subscribe(data=>{
        if(data){
          this.mojePorudzbine = data
        }
      })
      this.objekatService.getProizvod(proizvodID).subscribe(data=>{
        if(data){
          this.proizvod = data
          this.objekatService.urediProizvod("",proizvodID, this.proizvod.naziv, this.proizvod.sport, 
            this.proizvod.cena, this.proizvod.zalihe+kol).subscribe(response=>{
            if(response){
              this.proizvod = response
            }
          })
        }
      })
    }, error=>{
      console.log(error)
    })
  }

  deaktiviraj(oglasId: string){
    this.oglasService.deaktivirajOglas(oglasId).subscribe(data=>{
      if(data){
        this.oglasService.getOglasi().subscribe(data=>{
          if(data){
            this.oglasiRezervacije = data;
          }
        })
      }
    })
  }

  posaljiZahtev(oglasId: string){
    this.oglasService.posaljiZahtev(oglasId, this.user.username).subscribe(data=>{
      if(data){
        this.oglasService.getOglasi().subscribe(data=>{
          if(data){
            this.oglasiRezervacije = data;
          }
        })
      }
    })
  }

  prihvatiZahtev(oglasId: string, korisnik: string ){
    this.oglasService.prihvatiZahtev(oglasId, korisnik).subscribe(data=>{
      if(data){
        this.oglasService.getOglasi().subscribe(data=>{
          if(data){
            this.oglasiRezervacije = data;
          }
        })
      }
    })
  }
  obrisiZahtev(oglasId: string, korisnik: string){
    this.oglasService.obrisiZahtev(oglasId, korisnik).subscribe(data=>{
      if(data){
        this.oglasService.getOglasi().subscribe(data=>{
          if(data){
            this.oglasiRezervacije = data;
          }
        })
      }
    })
  }

  canOtkazi(rezervacija: Rezervacija){
    const [sati, minuti] = rezervacija.odVreme.split(':').map(Number);
    const termin = new Date(rezervacija.datum);
    termin.setHours(sati, minuti, 0, 0);
    const sada = new Date();
    const razlikaMs = termin.getTime() - sada.getTime();
    const razlikaSati = razlikaMs / (1000 * 60 * 60);
    if(razlikaSati >= 12){
      return true;
    }
    return false;
  }

  otkaziRezervaciju(rezervacija: Rezervacija){
    console.log(rezervacija._id);
    this.rezervacijaService.promeniStatusRezervacije(rezervacija._id, "otkazana").subscribe(data=>{
      if(data){
        console.log(data);
        this.rezervacijaService.getRezervacijePoKorisniku(this.user.username).subscribe(data=>{
          if(data){
            this.mojeRezervacije = data;
            window.location.reload();
          }
        })
      }
    })
  }

  statistika(){
    this.sportistaRouter.navigate(['/statistika'])
  }
}
