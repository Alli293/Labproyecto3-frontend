import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { CategoriasComponent } from './components/categorias/categorias';
import { CategoriaFormComponent } from './components/categoria-form/categoria-form';
import { ProductosComponent } from './components/productos/productos';
import { ProductoFormComponent } from './components/producto-form/producto-form';
import { UsuariosComponent } from './components/usuarios/usuarios';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'categorias',
    component: CategoriasComponent,
    canActivate: [authGuard]
  },
  {
    path: 'categorias/nueva',
    component: CategoriaFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'categorias/editar/:id',
    component: CategoriaFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'productos',
    component: ProductosComponent,
    canActivate: [authGuard]
  },
  {
    path: 'productos/nuevo',
    component: ProductoFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'productos/editar/:id',
    component: ProductoFormComponent,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'usuarios',
    component: UsuariosComponent,
    canActivate: [authGuard, adminGuard]
  },
  { path: '**', redirectTo: '/login' }
];