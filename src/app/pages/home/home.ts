import { Component } from '@angular/core';
import { Carousel } from "../../component/carousel/carousel";
import { Footer } from "../../component/footer/footer";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [Carousel,RouterLink,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
