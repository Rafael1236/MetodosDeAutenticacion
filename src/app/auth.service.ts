import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/auth';

  register(data: {
  correo: string;
  nombre_usuario: string;
  password: string;
  numero_telefono: string; // en formato E.164, ej: +5037XXXXXXX
  tipo_usuario: 'ADMIN' | 'DOCENTE';
}) {
  return this.http.post(`${this.base}/register`, data);
}

  login(data: { emailOrUsername: string; password: string; channel: 'email'|'sms' }) {
  return this.http.post<{ requires2FA: boolean; previewUrl?: string | null; channel: 'email'|'sms' }>(`${this.base}/login`, data);
}
  verifyOtp(data: { emailOrUsername: string; otp: string }) {
  return this.http.post<{ ok: boolean; token: string; tipo_usuario: 'ADMIN' | 'DOCENTE' }>(
    `${this.base}/verify-otp`,
    data
  );
}
  resendOtp(emailOrUsername: string) {
    return this.http.post<{ ok: boolean; previewUrl?: string | null }>(`${this.base}/resend-otp`, { emailOrUsername });
  }
  
}
