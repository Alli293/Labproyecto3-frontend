export interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidadEnStock: number;
  categoriaId: number;
}