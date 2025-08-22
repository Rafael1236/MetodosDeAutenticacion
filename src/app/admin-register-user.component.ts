import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  standalone: true,
  selector: 'app-admin-register-user',
  imports: [FormsModule, CommonModule],
  template: `
  <div class="container py-4" style="max-width:600px;">
    <div class="card shadow">
      <div class="card-body">
        <h5 class="card-title mb-3">Registrar nuevo usuario</h5>
        <form (ngSubmit)="onSubmit()" #f="ngForm">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Correo</label>
              <input class="form-control" name="correo" [(ngModel)]="correo" required email>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Nombre de usuario</label>
              <input class="form-control" name="nombre_usuario" [(ngModel)]="nombre_usuario" required minlength="3" maxlength="50">
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Contraseña</label>
              <input type="password" class="form-control" name="password" [(ngModel)]="password" required minlength="8">
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Teléfono (E.164)</label>
              <input class="form-control" name="numero_telefono" [(ngModel)]="numero_telefono" required placeholder="+5037XXXXXXX">
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Tipo de usuario</label>
            <select class="form-select" name="tipo_usuario" [(ngModel)]="tipo_usuario" required>
              <option value="ADMIN">ADMIN</option>
              <option value="DOCENTE">DOCENTE</option>
            </select>
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-primary" [disabled]="loading || !f.valid">Registrar</button>
            <button class="btn btn-outline-secondary" type="button" (click)="limpiar()">Limpiar</button>
          </div>

          <div *ngIf="msg" class="alert mt-3" [class.alert-success]="ok" [class.alert-danger]="!ok">{{msg}}</div>
        </form>
      </div>
    </div>
  </div>
  `
})
export class AdminRegisterUserComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  correo=''; nombre_usuario=''; password=''; numero_telefono=''; tipo_usuario:'ADMIN'|'DOCENTE'='DOCENTE';
  loading=false; ok=false; msg='';

  onSubmit(){
    this.loading=true; this.msg='';
    this.auth.register({
      correo: this.correo,
      nombre_usuario: this.nombre_usuario,
      password: this.password,
      numero_telefono: this.numero_telefono,
      tipo_usuario: this.tipo_usuario
    }).subscribe({
      next: () => { this.loading=false; this.ok=true; this.msg='Usuario creado.'; this.limpiar(); },
      error: (e) => { this.loading=false; this.ok=false; this.msg= e?.error?.error || 'Error al registrar'; }
    });
  }
  limpiar(){ this.correo=''; this.nombre_usuario=''; this.password=''; this.numero_telefono=''; this.tipo_usuario='DOCENTE'; }
}
