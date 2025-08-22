import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { OtpComponent } from './otp.component';
import { AdminHomeComponent } from './admin-home.component';
import { DocenteHomeComponent } from './docente-home.component';
import { AdminRegisterUserComponent } from './admin-register-user.component';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'otp', component: OtpComponent },
  {
    path: 'admin',
    canMatch: [adminGuard],
    children: [
      { path: '', component: AdminHomeComponent },
      { path: 'users/new', component: AdminRegisterUserComponent }, // solo admin
    ]
  },
  { path: 'docente', component: DocenteHomeComponent },
];
