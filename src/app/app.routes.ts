import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home';
import { ProductsComponent } from './Pages/products/products';
import { ContactComponent } from './Pages/contact/contact';
import { Singlelistview } from './Pages/singlelistview/singlelistview';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'singlelistview/:id', component: Singlelistview },
];
