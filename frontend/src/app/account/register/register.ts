import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../service/user-service';
import { Router } from '@angular/router';
import { ObjekatService } from '../../service/objekat-service';
import { SportService } from '../../service/sport-service';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  private registerService = inject(UserService);
  private objekatService = inject(ObjekatService);
  private sportService = inject(SportService);
  private registerRouter = inject(Router);

  username = "";
  password = "";
  type = "";
  firstname = "";
  lastname = "";
  phone = "";
  mail = "";
  photo = "";
  trener=false;
  status = "";
  potvrda = "";
  message = "";

  /* ---------- LOZINKA ---------- */

  proveriLozinku(lozinka: string): string[] {
    const greske: string[] = [];

    if (!/^[A-Za-z]/.test(lozinka)) greske.push("Lozinka mora početi slovom.");
    if (lozinka.length < 8 || lozinka.length > 12) greske.push("Lozinka mora imati između 8 i 12 karaktera.");
    if (!/[A-Z]/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedno veliko slovo.");
    if (!/\d/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedan broj.");
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(lozinka)) greske.push("Lozinka mora sadržati bar jedan specijalni znak.");

    return greske;
  }

  get porukeLozinke(): string[] {
    return this.proveriLozinku(this.password);
  }

  get lozinkeSePoklapaju(): boolean {
    return this.password === this.potvrda;
  }

  /* ---------- DUGME ---------- */

get dugmeOmoguceno(): boolean {

  const osnovniUslovi =
    this.porukeLozinke.length === 0 &&
    this.lozinkeSePoklapaju;

  if (this.type !== "zaposleni") {
    return osnovniUslovi;
  }

  return (
    osnovniUslovi &&
    this.greskeMaticni.length === 0 &&
    this.greskePIB.length === 0
  );
}

  /* ---------- SPORTS ---------- */

  sportovi: string[] = [];
  ngOnInit(): void {
    this.sportService.getSportovi().subscribe(data => {
      if (data) {
        this.sportovi = data.map((sport: any) => sport.naziv);
      }
    });
  }

  sports: string[] = [];
  sportMess = "";

  toggleSport(sport: string) {

    if (this.sports.includes(sport)) {
      this.sports = this.sports.filter(s => s !== sport);
    }
    else {
      if (this.sports.length < 5) {
        this.sports.push(sport);
      } else {
        this.sportMess = "Možete izabrati maksimalno 5 sportova";
      }
    }
  }

  nazad() {
    window.history.go(-1);
  }

  homepage() {
    navigateToHome(this.registerRouter);
  }


  /* ---------- SLIKA ---------- */

  onFileSelect(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    const allowedMimeType = ["image/png", "image/jpeg", "image/jpg"];

    if (file && allowedMimeType.includes(file.type)) {
      const reader = new FileReader();
      reader.onload = () => {
        this.photo = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  generateAvatar() {
    this.photo = `https://api.dicebear.com/9.x/initials/svg?seed=${this.username}`;
  }

  /*-------------- OBJEKAT ----------------*/

  naziv = "";
  adresa = "";
  maticniBroj = "";
  pib = "";
  ocena = 0;
  zaposleni: any[] = [];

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

  porukObjekat = "";

  proveriObjekat() {
    this.objekatService
      .nadjiObjekatPoMaticnomBroju(this.maticniBroj)
      .subscribe({
        next: (objekat) => {

          // objekat ne postoji -> kreiraj ga
          if (!objekat) {

            this.objekatService
              .registerObjekat(
                this.naziv,
                this.adresa,
                this.maticniBroj,
                this.pib,
                this.username
              )
              .subscribe({
                next: () => {
                  this.registrujKorisnika();
                },

                error: (err) => {
                  if (err.status === 501) {
                    this.porukObjekat = "Matični broj već postoji.";
                  } else if (err.status === 502) {
                    this.porukObjekat = "PIB već postoji.";
                  } else {
                    this.porukObjekat =
                      "Greška pri registraciji objekta.";
                  }
                }
              });

            return;
          }

          // već ima 2 zaposlena
          if (objekat.zaposleni.length >= 2) {
            this.porukObjekat =
              "Ovaj objekat već ima 2 zaposlena.";
            return;
          }

          // dodaj zaposlenog u postojeći objekat
          this.objekatService
            .dodajZaposlenog(
              this.maticniBroj,
              this.username
            )
            .subscribe({
              next: () => {
                this.registrujKorisnika();
              },

              error: (err) => {
                this.message =
                  "Greška pri dodavanju zaposlenog.";
                console.error(err);
              }
            });
        },

        error: (err) => {
          this.porukObjekat =
            "Greška pri učitavanju objekta.";
          console.error(err);
        }
      });
  }

  //-------------- Registracija korisnika ----------------

  register() {
    this.porukObjekat = "";
    if (!this.dugmeOmoguceno) {
      this.message = "Popunite ispravno polja!";
      return;
    }

    if (this.type === "zaposleni") {
      this.proveriObjekat();
      return;
    }

    this.registrujKorisnika();
  }

  registrujKorisnika() {
    this.status = "nov zahtev";

    this.registerService.register(
      this.username,
      this.password,
      this.firstname,
      this.lastname,
      this.mail,
      this.phone,
      this.type,
      this.photo,
      this.status,
      this.sports, 
      this.trener
    ).subscribe({
      next: (user) => {
        if (user) {
          this.message =
            "Uspesna registracija. Nalog ce biti odobren od strane administratora";
        }
      },

      error: (err) => {
        if (err.status === 501) {
          this.message =
            err.error.message || "Korisnicko ime vec postoji";
        } else if (err.status === 502) {
          this.message =
            err.error.message || "Mail vec postoji";
        } else {
          this.message =
            "Greška pri registraciji. Pokušajte ponovo.";
        }

        console.error(err);
      }
    });
  }

  login(){
    this.registerRouter.navigate(["/login"])
  }
}