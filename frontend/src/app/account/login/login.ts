import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../service/user-service';
import { navigateToHome } from '../../utils/navigation';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private loginService = inject(UserService);
  private loginRouter = inject(Router);

  username = "";
  password = "";
  message = "";

  nazad(){
    window.history.go(-1)
  }

  login() {
    this.loginService.login(this.username, this.password).subscribe({
      next: (user) => {
        if (user) {
         if (user.status == "odobreno") {
            localStorage.setItem("loggedUser", JSON.stringify(user));
            if(user.type=="sportista"){
              if(localStorage.getItem("objekatSportista")){
                this.loginRouter.navigate(["/objekatDetalji"])
              }else{
                this.loginRouter.navigate(["/sportista"]);
              }
            } else{
              this.loginRouter.navigate(["/zaposleni"]);
            }  
          } else if (user.status == "neodobreno") { 
            this.message = "Nalog čeka na odobrenje od strane administratora";
          } else {
            this.message = "Vaš nalog je deaktiviran";
          }
        } else {
          this.message = "Nepoznata greška prilikom prijave.";
        }
      },
      error: (err) => {
        if (err.status === 401) {
          this.message = err.error.message || "Pogrešna lozinka.";
        } else if (err.status === 404) {
        this.message = err.error.message || "Korisnik ne postoji. Registruj se!";
        } else {
          this.message = "Greška pri logovanju. Pokušajte ponovo.";
        }
        console.error('Error:', err);
      }
    });
  }

  homepage(){
    navigateToHome(this.loginRouter)
  }

  zaboravljena(){
    this.loginRouter.navigate(['/lozinka'])
  }

  register(){
   this.loginRouter.navigate(["/register"])
  }
}
