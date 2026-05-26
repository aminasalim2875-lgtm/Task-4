import { ChangeDetectorRef, Component } from '@angular/core';
import { Fakeapi } from '../../fakeapi';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-name',
  imports: [],
  templateUrl: './product-name.html',
  styleUrl: './product-name.css',
})
export class ProductName {
  productDetails:any;
  id:any;
  constructor(private api:Fakeapi,private cdr:ChangeDetectorRef,private route:ActivatedRoute){}
  ngOnInit(){
    this.id=this.route.snapshot.paramMap.get('id');
    this.api.getFakeProductById(this.id).subscribe((res: any)=>{
      this.productDetails=res;
      this.cdr.detectChanges();
    })
  }
}
