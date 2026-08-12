import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { navigateToHome } from './utils/navigation';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private appRouter = inject(Router)
  title="SportSphere Hub"

  homepage(){
    navigateToHome(this.appRouter)
  }

  nazad(){
    window.history.go(-1)
  }
}
