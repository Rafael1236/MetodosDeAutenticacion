import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin-home',
  imports: [RouterLink],
  template: `
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand" routerLink="/admin">Academia · Admin</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navAdmin">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="navAdmin" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <a class="nav-link" routerLink="/admin">Inicio</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" routerLink="/admin/users/new">Registrar usuario</a>
          </li>
        </ul>
        <button class="btn btn-outline-light" (click)="logout()">Cerrar sesión</button>
      </div>
    </div>
  </nav>

  <div class="container py-4">
    <h3 class="mb-3">Panel Administrador</h3>
    <p>Bienvenido. Usa la opción “Registrar usuario” para crear docentes o administradores.</p>
  </div>
  `
})
export class AdminHomeComponent {
  logout(){ localStorage.removeItem('token'); localStorage.removeItem('role'); location.href='/login'; }
}
