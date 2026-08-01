import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './charts.html',
  styleUrl: './charts.css',
})
export class Charts {
  chartData = [
    { label: 'Mon', value: 72 },
    { label: 'Tue', value: 84 },
    { label: 'Wed', value: 66 },
    { label: 'Thu', value: 91 },
    { label: 'Fri', value: 88 },
  ];
}
