import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
<div class="min-vh-100 d-flex align-items-center justify-content-center">
  <div class="card shadow p-4" style="width: 420px;">
    <h4 class="mb-3 text-center">Iniciar sesión</h4>
    <form (ngSubmit)="onSubmit()" #f="ngForm">
      <div class="mb-3">
        <label class="form-label">Correo o usuario</label>
        <input class="form-control" name="emailOrUsername"
               [(ngModel)]="emailOrUsername" required minlength="3">
      </div>
      <div class="mb-3">
        <label class="form-label">Contraseña</label>
        <input class="form-control" type="password" name="password"
               [(ngModel)]="password" required minlength="8">
      </div>
      <div class="mb-3">
  <label class="form-label">Verificar por</label>
  <select class="form-select" [(ngModel)]="channel" name="channel">
    <option value="email">Correo</option>
    <option value="sms">SMS</option>
  </select>
</div>
      <button class="btn btn-primary w-100" [disabled]="loading || !f.valid">Entrar</button>
      <button class="btn btn-outline-secondary w-100 mt-2" type="button"
              (click)="seedUser()" [disabled]="loading">Registrar demo</button>
      <div *ngIf="error" class="alert alert-danger mt-3">{{error}}</div>
      <div *ngIf="previewUrl" class="alert alert-info mt-3">
        Correo de prueba: <a [href]="previewUrl" target="_blank">ver email</a>
      </div>
    </form>
  </div>
</div>
`
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  emailOrUsername = 'demo@local.test';
  password = 'Secret123!';
  error = '';
  loading = false;
  previewUrl: string | null | undefined;
  channel: 'email' | 'sms' = 'email';

  onSubmit() {
    this.error = '';
    this.loading = true;
    this.auth.login({ emailOrUsername: this.emailOrUsername, password: this.password, channel: this.channel })
      .subscribe({
        next: (r) => {
          this.loading = false;
          this.previewUrl = r.previewUrl;
          if (r.requires2FA) {
            sessionStorage.setItem('emailOrUsername', this.emailOrUsername);
            this.router.navigateByUrl('/otp');
          }
        },
        error: (e) => { this.loading = false; this.error = e?.error?.error || 'Error'; }
      });
  }

  seedUser() {
    this.loading = true;
    this.auth.register({
  correo: 'demo@local.test',
  nombre_usuario: 'demo',
  password: 'Secret123!',
  numero_telefono: '+50370000000', // pon un número válido si usarás SMS
  tipo_usuario: 'ADMIN'
})

      .subscribe({
        next: () => { this.loading = false; alert('Usuario demo creado. Ahora inicia sesión.'); },
        error: (e) => { this.loading = false; alert(e?.error?.error || 'Quizá ya existe.'); }
      });
  }
}
