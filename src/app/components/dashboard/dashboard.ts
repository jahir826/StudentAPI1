import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Charts } from '../charts/charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, Charts],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
