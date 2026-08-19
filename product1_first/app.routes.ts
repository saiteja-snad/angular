import { Routes } from '@angular/router';

import { Login }
  from './auth/login/login';

import { Register }
  from './auth/register/register';

import { ProductList }
  from './product/product-list/product-list';

import { ProductForm }
  from './product/product-form/product-form';

import { EmployeeDetails }
  from './product/product-details/product-details';

import { authGuard }
  from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },
  {
    path: 'dashboard',
    component: ProductList,
    canActivate: [authGuard]
  },
  {
    path: 'products',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'products/add',
    component: ProductForm,
    canActivate: [authGuard]
  },

  {
    path: 'products/edit/:id',
    component: ProductForm,
    canActivate: [authGuard]
  },

  {
    path: 'products/:id',
    component: ProductDetails,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
