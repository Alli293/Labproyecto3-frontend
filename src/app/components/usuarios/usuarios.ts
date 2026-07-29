import { Component, OnInit, inject, signal } from '@angular/core';
import { UserService } from '../../services/user';
import { User } from '../../interfaces/user';

@Component({
  selector: 'app-usuarios',
  imports: [],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent implements OnInit {

  private userService = inject(UserService);

  usuarios = signal<User[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.userService.getAll().subscribe({
      next: (data) => this.usuarios.set(data),
      error: () => this.error.set('Error al cargar los usuarios.')
    });
  }
}
