import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Reports } from './components/reports/reports';
import { Student } from './components/student/student';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'reports', component: Reports },
  { path: 'students', component: Student },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
