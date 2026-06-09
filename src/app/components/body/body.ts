import { Component } from '@angular/core';
import { Student } from '../student/student';

@Component({
  selector: 'app-body',
  imports: [Student],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {}
