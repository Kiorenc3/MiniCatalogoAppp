import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. CORRECCIÓN: Importar ProductListComponent
import { ProductListComponent } from './product-list';

// 2. CORRECCIÓN: Usar ProductListComponent en describe
describe('ProductListComponent', () => {
  // 3. CORRECCIÓN: Usar ProductListComponent en la declaración de variables
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 4. CORRECCIÓN: Usar ProductListComponent en imports
      imports: [ProductListComponent]
    })
    .compileComponents();

    // 5. CORRECCIÓN: Usar ProductListComponent al crear el componente
    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});