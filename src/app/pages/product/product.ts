import { ChangeDetectorRef, Component } from '@angular/core';
import { ProductCard } from "../product-card/product-card";
import { productdata } from '../../productdata';
import { Fakeapi } from '../../fakeapi';

@Component({
  selector: 'app-product',
  imports: [ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data: any[]=[];
  constructor(private api:Fakeapi, private cdr: ChangeDetectorRef){}
  ngOnInit(){
    this.api.getFakeProducts().subscribe((res: any)=>{
      this.data=res;
      this.cdr.detectChanges()
    })
  }

}
