import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
  <div class="container py-5">
    <div class="d-flex justify-content-between align-items-center">
      <h3>Dashboard</h3>
      <button class="btn btn-outline-danger" (click)="logout()">Cerrar sesión</button>
    </div>
    <hr>
    <p>¡Bienvenido! Tu login con OTP por correo funcionó.</p>
  </div>
  `
})
export class DashboardComponent {
  logout() {
    localStorage.removeItem('token');
    location.href = '/login';
  }
}
