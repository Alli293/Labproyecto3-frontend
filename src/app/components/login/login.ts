import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = signal('');
  password = signal('');
  error = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    if (!this.email()) {
      this.error.set('El email es requerido.');
      return;
    }
    if (!this.email().includes('@')) {
      this.error.set('Ingresá un email válido.');
      return;
    }
    if (!this.password()) {
      this.error.set('La contraseña es requerida.');
      return;
    }
    if (this.password().length < 6) {
      this.error.set('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    this.error.set('');
    this.authService.login(this.email(), this.password()).subscribe({
      next: () => this.router.navigate(['/categorias']),
      error: () => this.error.set('Credenciales incorrectas. Intente de nuevo.')
    });
  }
}