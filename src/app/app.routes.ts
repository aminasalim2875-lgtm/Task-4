import { DefaultTitleStrategy, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Product } from './pages/product/product';
import { Contact } from './pages/contact/contact';
import { ProductName } from './pages/product-name/product-name';

export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'about',component:About
    },
    {
        path:'products',component:Product
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'details/:id',component:ProductName
    }
];
