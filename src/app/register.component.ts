import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
  <div class="min-vh-100 d-flex align-items-center justify-content-center">
    <div class="card shadow p-4" style="width:420px;">
      <h4 class="mb-3 text-center">Crear cuenta</h4>
      <form (ngSubmit)="onSubmit()" #f="ngForm">
        <div class="mb-3">
          <label class="form-label">Correo</label>
          <input class="form-control" name="correo" [(ngModel)]="correo" required email>
        </div>
        <div class="mb-3">
          <label class="form-label">Nombre de usuario</label>
          <input class="form-control" name="nombre_usuario" [(ngModel)]="nombre_usuario" required minlength="3" maxlength="50">
        </div>
        <div class="mb-3">
          <label class="form-label">Contraseña</label>
          <input class="form-control" type="password" name="password" [(ngModel)]="password" required minlength="8">
        </div>
        <div class="mb-3">
          <label class="form-label">Número de teléfono (E.164)</label>
          <input class="form-control" name="numero_telefono" [(ngModel)]="numero_telefono" required placeholder="+5037XXXXXXX">
        </div>
        <div class="mb-3">
          <label class="form-label">Tipo de usuario</label>
          <select class="form-select" name="tipo_usuario" [(ngModel)]="tipo_usuario" required>
            <option value="ADMIN">ADMIN</option>
            <option value="DOCENTE">DOCENTE</option>
          </select>
        </div>

        <button class="btn btn-primary w-100" [disabled]="loading || !f.valid">Registrarme</button>

        <div *ngIf="msg" class="alert mt-3" [class.alert-success]="ok" [class.alert-danger]="!ok">{{msg}}</div>
        <div class="text-center mt-2">
          <a routerLink="/login">¿Ya tienes cuenta? Inicia sesión</a>
        </div>
      </form>
    </div>
  </div>
  `
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  correo = '';
  nombre_usuario = '';
  password = '';
  numero_telefono = '';
  tipo_usuario: 'ADMIN' | 'DOCENTE' = 'DOCENTE';

  loading = false;
  msg = ''; ok = false;

  onSubmit() {
    this.loading = true; this.msg = '';
    this.auth.register({
      correo: this.correo,
      nombre_usuario: this.nombre_usuario,
      password: this.password,
      numero_telefono: this.numero_telefono,
      tipo_usuario: this.tipo_usuario
    }).subscribe({
      next: () => { this.loading = false; this.ok = true; this.msg = 'Usuario creado. Ahora inicia sesión.'; },
      error: (e) => { this.loading = false; this.ok = false; this.msg = e?.error?.error || 'Error'; }
    });
  }
}
