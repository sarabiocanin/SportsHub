import { Component, inject, OnInit } from '@angular/core';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { Objekat, Proizvod, RadnoVreme, Teren } from '../../models/objekat';
import { FormsModule } from '@angular/forms';
import { navigateToHome } from '../../utils/navigation';
import { Porudzbina } from '../../models/porudzbina';
import { PorudzbinaService } from '../../service/porudzbina-service';
import { DatePipe } from '@angular/common';
import { Rezervacija, RezervacijaInfo } from '../../models/rezervacija';
import { RezercavijaService } from '../../service/rezercavija-service';
import { CalendarOptions, DateSelectArg, EventDropArg, EventInput } from '@fullcalendar/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { OglasService } from '../../service/oglas-service';

@Component({
  selector: 'app-zaposleni',
  imports: [FormsModule, DatePipe, FullCalendarModule],
  templateUrl: './zaposleni.html',
  styleUrl: './zaposleni.css',
})
export class Zaposleni implements OnInit{

  private objekatService = inject(ObjekatService)
  private porudzbinaService = inject(PorudzbinaService)
  private rezervacijaService = inject(RezercavijaService)
  private zaposleniRouter = inject(Router)
  private oglasService = inject(OglasService)

  user = JSON.parse(localStorage.getItem("loggedUser")!)
  prikaziKalendar: string = ""
  mojiObjekti: Objekat[] = []
  mojiTereni: { objekatNaziv: string; teren: Teren }[] = [];
  mojePorudzbine: Porudzbina[] = []
  mojeRezervacije: RezervacijaInfo [] = []

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  logout(){
    localStorage.clear()
    this.zaposleniRouter.navigate(['/'])
  }

  profil(){
    this.zaposleniRouter.navigate(["/profil"])
  }

  pocetna(){
    navigateToHome(this.zaposleniRouter)
  }

  nazad(){
    window.history.go(-1)
  }

  ngOnInit(): void {
    this.objekatService.mojiObjekti(this.user.username).subscribe(data=>{
      this.mojiObjekti = data
      for (let objekat of this.mojiObjekti) {

        for (let teren of objekat.tereni) {
            this.mojiTereni.push({ objekatNaziv: objekat.naziv, teren: teren });
        }

        for (let proizvod of objekat.proizvodi) {
            this.porudzbinaService
                .getPorudzbinuPoProizvodu(proizvod._id)
                .subscribe(data => {
                    this.mojePorudzbine.push(...data);
                });
        }
    
        this.rezervacijaService
            .rezervacijePoObjektu(objekat._id)
            .subscribe((rezervacije: Rezervacija[]) => {
                for (let rezervacija of rezervacije) {
                    this.rezervacijaService
                        .getRezervacijaInfo(rezervacija._id)
                        .subscribe((data: RezervacijaInfo) => {
                            this.mojeRezervacije.push(data);
                        });
                }
            });
    }
    })
  }

  detalji(n: Objekat){
    localStorage.setItem("objekatZaposleni",JSON.stringify(n))
    this.zaposleniRouter.navigate(['/objekat'])
  }

  naziv = ""
  adresa = ""
  maticniBroj=""
  pib = ""
  registracijaPoruka = ""

  proveriMaticni(m: string): string[] {
    const greske: string[] = [];

    if (!/^\d{8}$/.test(m)) {
      greske.push("Matični broj mora imati tačno 8 cifara.");
    }

    return greske;
  }

  proveriPIB(pib: string): string[] {
    const greske: string[] = [];

    if (!/^[1-9]\d{8}$/.test(pib)) {
      greske.push("PIB mora imati 9 cifara i ne sme počinjati sa 0.");
    }

    return greske;
  }

  get greskeMaticni(): string[] {
    return this.proveriMaticni(this.maticniBroj);
  }

  get greskePIB(): string[] {
    return this.proveriPIB(this.pib);
  }

  sportovi : String[] = []
  proveriObjekat() {
    this.objekatService
      .nadjiObjekatPoMaticnomBroju(this.maticniBroj)
      .subscribe({
        next: (objekat) => {

          if (!objekat) {
            this.objekatService
              .registerObjekat(
                this.naziv,
                this.adresa,
                this.maticniBroj,
                this.pib,
                this.user.username
              ).subscribe({
              error: (err) => {
                if (err.status === 501) {
                  this.registracijaPoruka = "Matični broj već postoji.";
                } else if (err.status === 502) {
                  this.registracijaPoruka = "PIB već postoji.";
                } else {
                  this.registracijaPoruka =
                    "Greška pri registraciji objekta.";
                }
              }
            });
          return;
        }
      }
    });
    window.location.reload()
  }

  selectedFile: File | null = null;

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  uploadPoruka = ""
  uploadJson() {
  this.uploadPoruka = "";

  if (!this.selectedFile) {
    this.uploadPoruka = "Izaberi JSON fajl!";
    return;
  }

  this.objekatService.uploadObjektiJson(this.selectedFile)
    .subscribe({
      next: (res: any) => {
        this.uploadPoruka = res.message || "Uspešan upload";
      },
      error: (err) => {
        console.error(err);
        this.uploadPoruka = "Greška pri upload-u JSON fajla";
      }
    });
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

  prihvati(porudzbinaID: string){
    this.porudzbinaService.prihvatiPorudzbinu(porudzbinaID).subscribe(()=>{
      window.location.reload()
    })
  }

  isDosao(rez: RezervacijaInfo): boolean {
    if(rez.rezervacija.status === "zakazana"){
      const [sati, minuti] = rez.rezervacija.odVreme.split(':').map(Number);
      const termin = new Date(rez.rezervacija.datum.toString());
      termin.setHours(sati, minuti, 0, 0);
      const sada = new Date();
      const razlikaMs = termin.getTime() - sada.getTime();
      if(razlikaMs >= 10){
        return true;
      }
      return false;
    }
    return false;
  }

  otkaziRezervaciju(rezervacija: Rezervacija, status: string){
    this.rezervacijaService.promeniStatusRezervacije(rezervacija._id, status).subscribe(()=>{
      window.location.reload()
    })
  } 

  //--------------------Kalendar rezervacija--------------------
  pomObjekat: Objekat | null = null
  openCalendar = false;
  prikaziKalendarRezervacije(){
    this.openCalendar = true;
    if (!this.prikaziKalendar) {
      return;
    }

    this.pomObjekat = null;
    for (const objekat of this.mojiObjekti) {
      for (const teren of objekat.tereni) {
        if (teren._id === this.prikaziKalendar) {
          this.pomObjekat = objekat;
          break;
        }
      }
      if (this.pomObjekat) {
        break;
      }
    }

    this.calendarOptions = {
      ...this.calendarOptions,
      slotMinTime: this.getSlotMinTime(),
      slotMaxTime: this.getSlotMaxTime(),
      businessHours: this.getDayHours(),
    };
    this.loadCalendarEvents();
  }

  private toFcTime(value: string): string {
    const time = String(value).slice(0, 5); // HH:mm
    return time.length === 5 ? `${time}:00` : '08:00:00';
  }

  private getDayHours() {
    const dayMap: Record<string, number> = {
      ned: 0,
      pon: 1,
      uto: 2,
      sre: 3,
      cet: 4,
      pet: 5,
      sub: 6
    };

    const hours: RadnoVreme = this.pomObjekat?.workingHours ?? new RadnoVreme();
    const result: { daysOfWeek: number[]; startTime: string; endTime: string }[] = [];

    for (const [key, dayNum] of Object.entries(dayMap)) {
      const dan = hours[key as keyof RadnoVreme];
      if (dan?.open && dan?.close) {
        result.push({
          daysOfWeek: [dayNum],
          startTime: String(dan.open).slice(0, 5),
          endTime: String(dan.close).slice(0, 5)
        });
      }
    }
    return result;
  }

  private getSlotMinTime(): string {
    const days = this.getDayHours();
    if (days.length === 0) return '08:00:00';
    const earliest = days.map(d => d.startTime).sort()[0];
    return this.toFcTime(earliest);
  }

  private getSlotMaxTime(): string {
    const days = this.getDayHours();
    if (days.length === 0) return '22:00:00';
    const latest = days.map(d => d.endTime).sort().at(-1)!;
    return this.toFcTime(latest);
  }

  rezervacijePoTerenu: Rezervacija[] = [];

  private toEventDateTime(datum: Date | string, vreme: string): string {
    const raw = typeof datum === 'string' ? datum : new Date(datum).toISOString();
    const dateStr = raw.slice(0, 10); // YYYY-MM-DD
    const time = String(vreme || '00:00').slice(0, 5);
    return `${dateStr}T${time}:00`;
  }

  private mapRezervacijeToEvents(rezervacije: Rezervacija[]): EventInput[] {
    return rezervacije
      .filter((r: Rezervacija) => r.status === 'zakazana')
      .map((r: Rezervacija) => ({
        id: r._id,
        title: r.individualni ? 'Individualni termin' : 'Grupni termin',
        start: this.toEventDateTime(r.datum, r.odVreme),
        end: this.toEventDateTime(r.datum, r.doVreme),
        display: 'auto',
         backgroundColor: r.individualni ? '#000040' : '#004000',
         textColor: '#fff'
      }));
  }

  isTermin = false;
  proveriTermin(datum: Date, odVreme: string, doVreme: string) {
    const dani = [
      "ned",
      "pon",
      "uto",
      "sre",
      "cet",
      "pet",
      "sub"
    ];

    const dan = dani[datum.getDay()];
    const open = this.pomObjekat?.workingHours[dan as keyof RadnoVreme].open;
    const close = this.pomObjekat?.workingHours[dan as keyof RadnoVreme].close;
    if(odVreme >= open! && odVreme < close! && doVreme > open! && doVreme <= close!){
      this.isTermin = true;
    } else {
      this.isTermin = false;
    }
    return this.isTermin;
  }

  isSlobodanTermin = true;
  proveriSlobodanTermin(datum: Date, odVreme: string, doVreme: string){

    for (let i = 0; i < this.rezervacijePoTerenu.length; i++) {
     const datumRez = new Date(this.rezervacijePoTerenu[i].datum);
     if (datum.getTime() === datumRez.getTime()) {
      console.log("Datum je isti");
      if(this.rezervacijePoTerenu[i].odVreme >= odVreme && this.rezervacijePoTerenu[i].odVreme < doVreme || this.rezervacijePoTerenu[i].doVreme > odVreme && this.rezervacijePoTerenu[i].doVreme <= doVreme){
        this.isSlobodanTermin = false;
        return this.isSlobodanTermin;
      } else {
        this.isSlobodanTermin = true;
      }
     }
    }
    return this.isSlobodanTermin;
  }

  eventDrop(info: EventDropArg) {
    const start = info.event.start!;
    const end = info.event.end!;
    const datum = new Date(
      start
    );

    const odVreme =
    start.getHours().toString().padStart(2, '0') + ':' +
    start.getMinutes().toString().padStart(2, '0');

    const doVreme =
    end.getHours().toString().padStart(2, '0') + ':' +
    end.getMinutes().toString().padStart(2, '0');
    
    if(this.proveriTermin(datum, odVreme, doVreme) && this.proveriSlobodanTermin(datum, odVreme, doVreme)){
    this.rezervacijaService.promeniRezervaciju(info.event.id, datum, odVreme, doVreme).subscribe((rezervacija) => {
      //window.location.reload()
      this.oglasService.izmeniOglas(info.event.id, datum, odVreme, doVreme).subscribe((oglas) => {
        if(oglas){
          //window.location.reload()

        }
      })
    })
    } else {
      window.alert("Termin nije ispravan ili je zauzet");
      this.loadCalendarEvents()
      return;
    }
  }

  loadCalendarEvents() {
    if (!this.openCalendar) {
      return;
    }

    this.rezervacijaService.rezervacijePoTerenu(this.prikaziKalendar).subscribe((rezervacije) => {
      this.rezervacijePoTerenu = rezervacije || [];
      this.calendarOptions = {
        ...this.calendarOptions,
        events: this.mapRezervacijeToEvents(this.rezervacijePoTerenu)
      };
    });
  }

  calendarOptions: CalendarOptions = {
    plugins: [
      timeGridPlugin,
      interactionPlugin
    ],

    initialView: 'timeGridWeek',
    firstDay: 1,
    navLinks: false,

    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: ''
    },

    slotLabelFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    },
  
    eventTimeFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    },

    slotDuration: '01:00:00',

    slotMinTime: this.getSlotMinTime(),
    slotMaxTime: this.getSlotMaxTime(),
    allDaySlot: false,

    businessHours: this.getDayHours(),
    selectConstraint: 'businessHours',

    selectable: true,
    height: 'auto',
    eventBackgroundColor: '#005000',
    eventBorderColor: '#004000',
    eventTextColor: '#fff',

    events: [],
    editable: true,
    eventDurationEditable: true,
    eventStartEditable: true,

    select: (info: DateSelectArg) => {
      console.log("Od:", info.start);
      console.log("Do:", info.end);
    },

    eventDrop: (info) => {
      this.eventDrop(info);
    }

  };
}


