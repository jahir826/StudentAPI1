import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Charts } from '../charts/charts';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Charts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
