import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from "./components/student/student";
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Body } from './components/body/body';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Body, FormsModule],
  template: `
    <app-navbar></app-navbar>
    <router-outlet></router-outlet>
    <app-footer></app-footer>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('StudentAPI');
}
