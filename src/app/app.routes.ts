import { Routes } from '@angular/router';

import { Student } from './components/student/student';

export const routes: Routes = [
 
  { path: 'students', component: Student },
  { path: '', redirectTo: 'students', pathMatch: 'full' },
];
