import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ProductsPageComponent } from './products-page.component';
import { ProductsService } from '../../core/services/products.service';

describe('ProductsPageComponent', () => {
  let component: ProductsPageComponent;
  let fixture: ComponentFixture<ProductsPageComponent>;

  beforeEach(async () => {
    const productsServiceMock = {
      getProducts: () => of([])
    };
    await TestBed.configureTestingModule({
      imports: [ProductsPageComponent],
      providers: [{ provide: ProductsService, useValue: productsServiceMock }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
