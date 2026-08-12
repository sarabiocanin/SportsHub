import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../service/user-service';
import { navigateToHome } from '../../utils/navigation';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-promeni-lozinku',
  imports: [FormsModule],
  templateUrl: './promeni-lozinku.html',
  styleUrl: './promeni-lozinku.css',
})
export class PromeniLozinku implements OnInit{

  private loginService = inject(UserService);
  private loginRouter = inject(Router);

  user = JSON.parse(localStorage.getItem("lozinkaUser")!)
  expiresAt = localStorage.getItem("expiresAt")
  message = ""
  work = true
  pass = ""

  homepage(){
    navigateToHome(this.loginRouter)
  }

  ngOnInit(): void {
    if (!this.expiresAt || Date.now() > Number(this.expiresAt)){
      this.work = false
      this.message = "Vreme za promenu lozinke je isteklo"
    }
    
  }

  nazad(){
    window.history.go(-1)
  }

      /* ---------- LOZINKA ---------- */
  private lozinkaRegex = new RegExp(
    '^' +
    '[A-Za-z]' +                                 // 1. mora početi slovom
    '(?=.*[A-Z])' +                              // 2. bar jedno veliko slovo
    '(?=.*\\d)' +                                // 3. bar jedan broj
    '(?=.*[!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?`~])' + // 4. bar jedan specijalni znak
    '.{7,11}' +                                   // 5. ukupno 8–12 karaktera
    '$'
  );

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
    return this.proveriLozinku(this.pass);
  }

  promeniLozinku(){
    this.loginService.promeniLozinku(this.user.username, this.pass).subscribe(data=>{
      alert(data)
      this.loginRouter.navigate(['/login'])
    })
  }
   /* ---------- DUGME ---------- */
  get dugmeOmoguceno(): boolean {
    return this.porukeLozinke.length === 0;
  }

}
