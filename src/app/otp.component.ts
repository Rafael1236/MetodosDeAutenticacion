import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-otp',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
<div class="min-vh-100 d-flex align-items-center justify-content-center">
  <div class="card shadow p-4" style="width: 420px;">
    <h4 class="mb-3 text-center">Verificación OTP</h4>
    <form (ngSubmit)="onVerify()" #f="ngForm">
      <div class="mb-3">
        <label class="form-label">Código (6 dígitos)</label>
        <input class="form-control" name="otp" [(ngModel)]="otp"
               required pattern="^[0-9]{6}$" maxlength="6">
      </div>
      <button class="btn btn-success w-100" [disabled]="loading || !f.valid">Verificar</button>
      <button class="btn btn-outline-primary w-100 mt-2" type="button"
              (click)="onResend()" [disabled]="loading">Reenviar</button>

      <div *ngIf="error" class="alert alert-danger mt-3">{{error}}</div>
      <div *ngIf="previewUrl" class="alert alert-info mt-3">
        Correo de prueba: <a [href]="previewUrl" target="_blank">ver email</a>
      </div>
    </form>
  </div>
</div>
`

})
export class OtpComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  otp = '';
  error = '';
  loading = false;
  previewUrl: string | null | undefined;
  emailOrUsername = sessionStorage.getItem('emailOrUsername') || '';

  onVerify() {
    this.error = '';
    this.loading = true;
    this.auth.verifyOtp({ emailOrUsername: this.emailOrUsername, otp: this.otp })
      .subscribe({
        next: (r) => {
  this.loading = false;
  localStorage.setItem('token', r.token);
  localStorage.setItem('role', r.tipo_usuario); // ← guarda rol
  if (r.tipo_usuario === 'ADMIN') this.router.navigateByUrl('/admin');
  else this.router.navigateByUrl('/docente');
},
        error: (e) => { this.loading = false; this.error = e?.error?.error || 'Error'; }
      });
  }

  onResend() {
    this.loading = true;
    this.auth.resendOtp(this.emailOrUsername)
      .subscribe({
        next: (r) => { this.loading = false; this.previewUrl = r.previewUrl; },
        error: (e) => { this.loading = false; this.error = e?.error?.error || 'Error'; }
      });
  }
}
