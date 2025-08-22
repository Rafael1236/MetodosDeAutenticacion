import { Component } from '@angular/core';
@Component({
  standalone: true,
  selector: 'app-docente-home',
  template: `
  <div class="container py-5">
    <h3>Panel Docente</h3>
    <p>Bienvenido, docente.</p>
    <button class="btn btn-outline-danger" (click)="logout()">Cerrar sesión</button>
  </div>
  `
})
export class DocenteHomeComponent {
  logout(){ localStorage.removeItem('token'); location.href='/login'; }
}
