import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../service/user-service';
import { navigateToHome } from '../../utils/navigation';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SportService } from '../../service/sport-service';

@Component({
  selector: 'app-profil',
  imports: [FormsModule],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil implements OnInit {

  private profilService = inject(UserService)
  private sportService = inject(SportService)
  private profilRouter = inject(Router)

  user = JSON.parse(localStorage.getItem("loggedUser")!)
  id = this.user.username

  logout(){
    localStorage.clear()
    this.profilRouter.navigate(['/'])
  }

  nazad(){
    localStorage.setItem("loggedUser", JSON.stringify(this.user))
    window.history.go(-1)
  }

  homepage(){
    navigateToHome(this.profilRouter)
  }

  messSacuvaj = ""
  sacuvaj(){
    if(this.sportsNovi.length > 0){ 
      this.user.sports = this.sportsNovi
    }
    console.log(this.user.sports)
   this.profilService.sacuvajPromene(this.id, this.user).subscribe(data=>{
    if(data) {
      this.messSacuvaj = "Uspesno sacuvane promene"
    }
    })
  }

  promeniLozinku(){
        const expiresAt = Date.now() + 30 * 60 * 1000; // 30 min

        localStorage.setItem("lozinkaUser", JSON.stringify(this.user));
        localStorage.setItem("expiresAt", expiresAt.toString());

        this.profilRouter.navigate(["/promeniLozinku"]);

  }

     /* ---------- SLIKA ---------- */
  onFileSelect(event: Event){
    const file = (event.target as HTMLInputElement).files?.[0];
    const allowedMimeType = ["image/png", "image/jpeg", "image/jpg"]
    if (file && allowedMimeType.includes(file.type)){
      const reader = new FileReader();
      reader.onload = () => {
        this.user.photo = reader.result as string;
      }
      reader.readAsDataURL(file);
    }
  }

   /* ---------- SPORTS ---------- */
sportovi: string[] = [];

sportsNovi: string[] = [];

sportMess = "";

ngOnInit(): void {
  this.sportService.getSportovi().subscribe(data => {
    if (data) {
      this.sportovi = data.map((sport: any) => sport.naziv);
    }
  });

  this.resetSportsSelection();
}

resetSportsSelection() {
  this.sportsNovi = []; // dropdown kreće bez selekcije
}

toggleSport(sport: string) {
  this.sportMess = "";

  if (this.sportsNovi.includes(sport)) {
    this.sportsNovi = this.sportsNovi.filter(s => s !== sport);
  } else {
    if (this.sportsNovi.length < 5) {
      this.sportsNovi.push(sport);
    } else {
      this.sportMess = "Možete izabrati maksimalno 5 sportova";
    }
  }
}

}
