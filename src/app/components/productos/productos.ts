import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductoService } from '../../services/producto';
import { AuthService } from '../../services/auth';
import { Producto } from '../../interfaces/producto';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit {

  authService = inject(AuthService);
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getAll().subscribe({
      next: (data) => this.productos.set(data),
      error: () => this.error.set('Error al cargar los productos.')
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Estás segura de que querés eliminar este producto?')) {
      this.productoService.delete(id).subscribe({
        next: () => this.cargarProductos(),
        error: () => this.error.set('Error al eliminar el producto.')
      });
    }
  }
}
