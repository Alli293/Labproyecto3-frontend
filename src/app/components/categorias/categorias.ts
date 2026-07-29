import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriaService } from '../../services/categoria';
import { AuthService } from '../../services/auth';
import { Categoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-categorias',
  imports: [RouterLink],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class CategoriasComponent implements OnInit {

  authService = inject(AuthService);
  private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.getAll().subscribe({
      next: (data) => this.categorias.set(data),
      error: () => this.error.set('Error al cargar las categorías.')
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Estás segura de que querés eliminar esta categoría?')) {
      this.categoriaService.delete(id).subscribe({
        next: () => this.cargarCategorias(),
        error: () => this.error.set('Error al eliminar la categoría.')
      });
    }
  }
}
