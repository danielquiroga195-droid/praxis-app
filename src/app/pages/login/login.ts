import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PraxisService } from '../../services/praxis.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  authMode: 'login' | 'register' = 'login';
  username = '';
  password = '';
  confirmPassword = '';

  userError = '';
  passError = '';
  confirmError = '';
  alertMessage = '';
  alertType: 'error' | 'success' | '' = '';

  constructor(private praxisService: PraxisService, private router: Router) {
    if (this.praxisService.getActiveUsername()) {
      this.router.navigate(['/praxis']);
    }
  }

  switchMode(mode: 'login' | 'register'): void {
    this.authMode = mode;
    this.clearErrors();
    this.username = '';
    this.password = '';
    this.confirmPassword = '';
  }

  clearErrors(): void {
    this.userError = '';
    this.passError = '';
    this.confirmError = '';
    this.alertMessage = '';
    this.alertType = '';
  }

  onSubmit(): void {
    this.clearErrors();
    const cleanUser = this.username.trim();
    let hasError = false;

    if (!cleanUser) {
      this.userError = 'El nombre de usuario es obligatorio.';
      hasError = true;
    } else if (cleanUser.length < 3) {
      this.userError = 'Debe tener al menos 3 caracteres.';
      hasError = true;
    } else if (/\s/.test(cleanUser)) {
      this.userError = 'No uses espacios en el usuario (usa guion bajo _).';
      hasError = true;
    }

    if (!this.password) {
      this.passError = 'La contraseña es obligatoria.';
      hasError = true;
    } else if (this.password.length < 4) {
      this.passError = 'La contraseña debe tener al menos 4 caracteres.';
      hasError = true;
    }

    if (this.authMode === 'register') {
      if (!this.confirmPassword) {
        this.confirmError = 'Confirma tu contraseña.';
        hasError = true;
      } else if (this.password !== this.confirmPassword) {
        this.confirmError = 'Las contraseñas no coinciden.';
        hasError = true;
      }
    }

    if (hasError) {
      this.alertType = 'error';
      this.alertMessage = 'Revisa los campos marcados antes de continuar.';
      return;
    }

    const res = this.authMode === 'login'
      ? this.praxisService.login(cleanUser, this.password)
      : this.praxisService.register(cleanUser, this.password);

    if (!res.ok) {
      this.alertType = 'error';
      this.alertMessage = res.error || 'Error de autenticación.';
      return;
    }

    this.alertType = 'success';
    this.alertMessage = `¡Bienvenido, ${cleanUser}! Cargando PRAXIS...`;
    setTimeout(() => this.router.navigate(['/praxis']), 550);
  }
}