import { Component, inject, OnInit } from '@angular/core';
import { ObjekatService } from '../../service/objekat-service';
import { Router } from '@angular/router';
import { User } from '../../models/user';
import { UserService } from '../../service/user-service';
import { navigateToHome } from '../../utils/navigation';
import { FormsModule } from '@angular/forms';
import { RezercavijaService } from '../../service/rezercavija-service';
import { OglasService } from '../../service/oglas-service';
import { CalendarOptions, DateSelectArg, EventInput } from '@fullcalendar/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Rezervacija } from '../../models/rezervacija';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-objekat-sportista',
  imports: [FormsModule, FullCalendarModule, DatePipe],
  templateUrl: './objekat-sportista.html',
  styleUrl: './objekat-sportista.css',
})
export class ObjekatSportista implements OnInit{

  private userService = inject(UserService)
  private objekatRouter = inject(Router)
  private rezervacijaService = inject(RezercavijaService)
  private oglasService = inject(OglasService)
  private objekatService = inject(ObjekatService)

  
  objekat = JSON.parse(localStorage.getItem("objekatSportista")!)
  user = JSON.parse(localStorage.getItem("loggedUser")!)

  logout(){
    localStorage.clear()
    this.objekatRouter.navigate(['/'])
  }

  login(){
    this.objekatRouter.navigate(["/login"])
  }

  register(){
   this.objekatRouter.navigate(["/register"])
  }

  nazad(){
    localStorage.removeItem("objekatSportista")
    window.history.go(-1)
  }

  pocetna(){
    navigateToHome(this.objekatRouter)
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  ngOnInit(): void {
    this.slike = this.objekat.slike || [];
    this.setVisibleCount();
    this.updateView();
    window.addEventListener("resize", () => {
      this.setVisibleCount();
      this.updateView();
    });
    this.getTreneri();
    this.loadCalendarEvents();
  }

  dodajLike(){
    this.objekatService.dodajLike(this.objekat.naziv).subscribe((objekat) => {
      if(objekat){
        this.objekat = objekat;
        localStorage.setItem("objekatSportista", JSON.stringify(this.objekat));
        window.location.reload();
      }
    });
  }
  dodajDislike(){
    this.objekatService.dodajDislike(this.objekat.naziv).subscribe((objekat) => {
      if(objekat){
        this.objekat = objekat;
        localStorage.setItem("objekatSportista", JSON.stringify(this.objekat));
        window.location.reload();
      }
    });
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

  // zaštita da index ne ode van opsega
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

  treneriZaSport: User[] = [];
  promeniIndividualni(){
    this.individualni = !this.individualni;
  }

  treneri: User[] = [];
  getTreneri(){
    for(let i = 0; i < this.objekat.zaposleni.length; i++){
      this.userService.dohvatiKorisnika(this.objekat.zaposleni[i]).subscribe((korisnik) => {
        if(korisnik && korisnik.trener === true){
        this.treneri.push(korisnik);
        }
      });
    }
  }

  promeniSport(){
    const teren = this.objekat.tereni.find(
      (t: any) => t._id === this.terenId
    );
  
    if (teren) {
      this.sport = teren.sport;
    }
  }

  terenIndex = 0;
  trenutniTeren = this.objekat.tereni[this.terenIndex];
  nextTeren() {
    this.terenIndex++;
    if(this.terenIndex >= this.objekat.tereni.length){
      this.terenIndex = 0;
    }
    this.trenutniTeren = this.objekat.tereni[this.terenIndex];
    this.loadCalendarEvents();
  }

  prevTeren() {
    this.terenIndex--;
    if(this.terenIndex < 0){
      this.terenIndex = this.objekat.tereni.length - 1;
    }
    this.trenutniTeren = this.objekat.tereni[this.terenIndex];
    this.loadCalendarEvents();
  }

  terenId = "";
  sport = "";
  datum: Date = new Date();
  odVreme = "";
  doVreme = "";
  mesta = 0;
  individualni = false;
  trener = ""
  isOglas = false;

  rezervacijaPoruka = ""
  oglasPoruka = "";
  rezervacijaId = "";


  tekstKomentara="";
  komentarPoruka = "";
  brPotvrdjenih = 0;
  brKomentara = 0;
  komentarisi(){

    for(let komentar of this.objekat.komentari){
      if(komentar.korisnik === this.user.username){
        this.brKomentara++;
      }
    }

    this.rezervacijaService.brPotvrdjenihPoObjektu(this.objekat._id, this.user.username).subscribe((rezultat) => {
      this.brPotvrdjenih = rezultat.brPotvrdjenih;
      if(this.brKomentara < this.brPotvrdjenih){
        this.objekatService.dodajKomentar(this.objekat.naziv, this.user.username, this.tekstKomentara).subscribe((objekat) => {
          if(objekat){
            this.objekat = objekat;
            localStorage.setItem("objekatSportista", JSON.stringify(this.objekat));
          }
        });
      } else {
        this.komentarPoruka = "Ne možete komentarisati. Nemate dovoljno potvrdjenih rezervacija.";
      }
    });
    
  }
  isKazneni = false;
  proveriKazneni() {
    this.rezervacijaService.kazneni(this.objekat._id, this.user.username).subscribe((rezultat) => {
      if (rezultat.kazneni >= this.objekat.kazneni) {
        this.isKazneni = true;
      } else {
        this.isKazneni = false;
      }
    });
    return this.isKazneni;
  }
  
  /** Local YYYY-MM-DD — avoids UTC shifting the calendar day by -1. */
  private toLocalDateStr(datum: Date | string): string {
    if (typeof datum === 'string') {
      return datum.slice(0, 10);
    }
    const d = new Date(datum);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  /** Noon local so JSON/ISO does not move the date to the previous UTC day. */
  private toSafeBookingDate(datum: Date | string): Date {
    const [y, m, d] = this.toLocalDateStr(datum).split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  isTermin = false;
  proveriTermin() {
    const dani = [
      "ned",
      "pon",
      "uto",
      "sre",
      "cet",
      "pet",
      "sub"
    ];
    const pomDatum = this.toSafeBookingDate(this.datum);
    const dan = dani[pomDatum.getDay()];
    
    const open = this.objekat.workingHours[dan].open;
    const close = this.objekat.workingHours[dan].close;
    if(this.odVreme >= open && this.odVreme < close && this.doVreme > open && this.doVreme <= close){
      this.isTermin = true;
    } else {
      this.isTermin = false;
    }
    return this.isTermin;
  }

  isSlobodanTermin = true;
  proveriSlobodanTermin(){
    const pomDatum = this.toLocalDateStr(this.datum);

    for (let i = 0; i < this.rezervacijePoTerenu.length; i++) {
     const datumRez = this.toLocalDateStr(this.rezervacijePoTerenu[i].datum);
     if (pomDatum === datumRez) {
      if(this.rezervacijePoTerenu[i].odVreme >= this.odVreme && this.rezervacijePoTerenu[i].odVreme < this.doVreme || this.rezervacijePoTerenu[i].doVreme > this.odVreme && this.rezervacijePoTerenu[i].doVreme <= this.doVreme){
        this.isSlobodanTermin = false;
        return this.isSlobodanTermin;
      } else {
        this.isSlobodanTermin = true;
      }
     }
    }
    return this.isSlobodanTermin;
  }

  rezervisi(){
    if(this.user === null){
      this.login();
      return;
    }
    if(this.proveriKazneni()){
      this.rezervacijaPoruka = "Prekoračili ste broj dozvoljenih odjava za ovaj objekat.";
      return;
    }
    this.proveriTermin();
    if(!this.isTermin){
      this.rezervacijaPoruka = "Molimo vas da unesete ispravan termin";
      return;
    }
    this.proveriSlobodanTermin();
    if(!this.isSlobodanTermin){
      this.rezervacijaPoruka = "Teren nije slobodan u izabranom terminu";
      return;
    }
    if (this.terenId === "" || this.datum === null || this.datum == null || this.odVreme === "" || this.doVreme === ""){
      this.rezervacijaPoruka = "Molimo vas da popunite polja za teren i termin";
      return;
    }
    if(this.mesta === 0 && this.isOglas){
      this.oglasPoruka = "Molimo vas da unesete broj mesta za oglas";
      return;
    }
    const datumRezervacije = this.toSafeBookingDate(this.datum);

    this.rezervacijaService.rezervisi(this.objekat._id, 
      this.terenId, 
      this.user.username, 
      this.trener, 
      this.trenutniTeren.sport,
      datumRezervacije, 
      this.odVreme, 
      this.doVreme, 
      this.mesta, 
      this.individualni)
    .subscribe((rezervacija) =>{
      this.rezervacijaId = rezervacija._id;

      this.showReservationModal = false;
      if(this.isOglas){
        this.oglasService.dodajOglas(this.rezervacijaId, this.objekat.naziv, this.objekat.adresa, this.trenutniTeren.ime, this.trenutniTeren.sport, datumRezervacije, this.odVreme, this.doVreme, this.mesta, this.user.username).subscribe((oglas) => {
          if(oglas){
            this.oglasPoruka = "Uspesno ste dodali oglas";
          }
        });
      }

      this.rezervacijaPoruka = "Uspesno ste rezervisali teren";
      this.terenId = "";
      this.sport = "";
      this.datum = new Date();
      this.odVreme = "";
      this.doVreme = "";
      this.mesta = 0;
      this.individualni = false;
      this.trener = ""
      this.isSlobodanTermin = true;
      this.isTermin = false;
      this.loadCalendarEvents();
    });
  }

  //---------------------------------kalendar---------------------------------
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

    const hours = this.objekat.workingHours || {};
    const result: { daysOfWeek: number[]; startTime: string; endTime: string }[] = [];

    for (const [key, dayNum] of Object.entries(dayMap)) {
      const dan = hours[key as keyof typeof hours];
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
    const dateStr = this.toLocalDateStr(datum);
    const time = String(vreme || '00:00').slice(0, 5);
    return `${dateStr}T${time}:00`;
  }

  private mapRezervacijeToEvents(rezervacije: Rezervacija[]): EventInput[] {
    return rezervacije
      .filter((r: Rezervacija) => r.status === 'zakazana')
      .map((r: Rezervacija) => ({
        start: this.toEventDateTime(r.datum, r.odVreme),
        end: this.toEventDateTime(r.datum, r.doVreme),
        display: 'background',
        backgroundColor: '#004000'
      }));
  }

  showReservationModal = false;
  private onSelectSlot(info: DateSelectArg) {
    // noon local — midnight local becomes previous day in UTC when serialized
    this.datum = new Date(
      info.start.getFullYear(),
      info.start.getMonth(),
      info.start.getDate(),
      12, 0, 0
    );
  
    this.odVreme =
      info.start.getHours().toString().padStart(2, '0') + ':' +
      info.start.getMinutes().toString().padStart(2, '0');
  
    this.doVreme =
      info.end!.getHours().toString().padStart(2, '0') + ':' +
      info.end!.getMinutes().toString().padStart(2, '0');

    this.terenId = this.trenutniTeren._id;
    this.sport = this.trenutniTeren.sport;

    this.showReservationModal = true;
  }

  loadCalendarEvents() {
    if (!this.trenutniTeren?._id) {
      return;
    }

    this.rezervacijaService.rezervacijePoTerenu(this.trenutniTeren._id).subscribe((rezervacije) => {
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
    select: this.onSelectSlot.bind(this),

    events: []
  };

}
