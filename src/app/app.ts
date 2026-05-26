import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./component/navbar/navbar";
import { Footer } from "./component/footer/footer";
import { Home } from "./pages/home/home";
import { About } from "./pages/about/about";
import { Contact } from "./pages/contact/contact";
import { Product } from "./pages/product/product";
import { ProductName } from "./pages/product-name/product-name";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, ProductName],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce');
}
