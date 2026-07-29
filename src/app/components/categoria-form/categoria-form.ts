import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-categoria-form',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.css'
})
export class CategoriaFormComponent implements OnInit {

  categoria: Categoria = { nombre: '', descripcion: '' };
  esEdicion = false;
  id: number | null = null;
  error = '';

  constructor(
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.esEdicion = true;
      this.categoriaService.getById(this.id).subscribe({
        next: (data) => this.categoria = data,
        error: () => this.error = 'Error al cargar la categoría.'
      });
    }
  }

  guardar(): void {
    if (this.esEdicion && this.id) {
      this.categoriaService.update(this.id, this.categoria).subscribe({
        next: () => this.router.navigate(['/categorias']),
        error: () => this.error = 'Error al actualizar la categoría.'
      });
    } else {
      this.categoriaService.create(this.categoria).subscribe({
        next: () => this.router.navigate(['/categorias']),
        error: () => this.error = 'Error al crear la categoría.'
      });
    }
  }
}