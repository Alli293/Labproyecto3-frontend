import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  name = signal('');
  lastname = signal('');
  email = signal('');
  password = signal('');
  error = signal('');
  success = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  register(): void {
    if (!this.name() || this.name().length < 2) {
      this.error.set('El nombre debe tener al menos 2 caracteres.');
      return;
    }
    if (!this.lastname() || this.lastname().length < 2) {
      this.error.set('El apellido debe tener al menos 2 caracteres.');
      return;
    }
    if (!this.email() || !this.email().includes('@')) {
      this.error.set('Ingresá un email válido.');
      return;
    }
    if (!this.password() || this.password().length < 6) {
      this.error.set('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    this.error.set('');
    this.authService.signup({
      name: this.name(),
      lastname: this.lastname(),
      email: this.email(),
      password: this.password()
    }).subscribe({
      next: () => {
        this.success.set(true);
        setTimeout(() => this.router.navigate(['/login']), 2500);
      },
      error: () => this.error.set('Error al registrar. El email ya existe o los datos son incorrectos.')
    });
  }
}