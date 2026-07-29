import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';
import { Producto } from '../../interfaces/producto';
import { Categoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-producto-form',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css'
})
export class ProductoFormComponent implements OnInit {

  producto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    cantidadEnStock: 0,
    categoriaId: 0
  };
  categorias: Categoria[] = [];
  esEdicion = false;
  id: number | null = null;
  error = '';

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.esEdicion = true;
      this.productoService.getById(this.id).subscribe({
        next: (data) => this.producto = data,
        error: () => this.error = 'Error al cargar el producto.'
      });
    }
  }

  cargarCategorias(): void {
    this.categoriaService.getAll().subscribe({
      next: (data) => this.categorias = data,
      error: () => this.error = 'Error al cargar las categorías.'
    });
  }

  guardar(): void {
    if (this.esEdicion && this.id) {
      this.productoService.update(this.id, this.producto).subscribe({
        next: () => this.router.navigate(['/productos']),
        error: () => this.error = 'Error al actualizar el producto.'
      });
    } else {
      this.productoService.create(this.producto).subscribe({
        next: () => this.router.navigate(['/productos']),
        error: () => this.error = 'Error al crear el producto.'
      });
    }
  }
}