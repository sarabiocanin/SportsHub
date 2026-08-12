import { Component, inject } from '@angular/core';
import { UserService } from '../../service/user-service';
import { navigateToHome } from '../../utils/navigation';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { timer } from 'rxjs';

@Component({
  selector: 'app-lozinka',
  imports: [FormsModule],
  templateUrl: './lozinka.html',
  styleUrl: './lozinka.css',
})
export class Lozinka {

  private loginService = inject(UserService);
  private loginRouter = inject(Router);

  homepage(){
    navigateToHome(this.loginRouter)
  }

  nazad(){
    window.history.go(-1)
  }

  username = ""
  mail = ""
  message = ""

  zahtev(){
    this.loginService.zahtev(this.username,this.mail).subscribe( data =>{
      if(data){
         const expiresAt = Date.now() + 30 * 60 * 1000; // 30 min

        localStorage.setItem("lozinkaUser", JSON.stringify(data));
        localStorage.setItem("expiresAt", expiresAt.toString());

        this.loginRouter.navigate(["/promeniLozinku"]);
      }else {
        this.message = "Ne postoji korisnik sa tim korisnickim imenom ili mejlom"
      }
    })   
  }



}
