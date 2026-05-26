import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductName } from './product-name';

describe('ProductName', () => {
  let component: ProductName;
  let fixture: ComponentFixture<ProductName>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductName],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductName);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
