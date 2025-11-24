import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. CORRECCIÓN: Importar ProductFormComponent
import { ProductFormComponent } from './product-form';

// 2. CORRECCIÓN: Usar ProductFormComponent en describe
describe('ProductFormComponent', () => {
  // 3. CORRECCIÓN: Usar ProductFormComponent en la declaración de variables
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 4. CORRECCIÓN: Usar ProductFormComponent en imports
      imports: [ProductFormComponent]
    })
    .compileComponents();

    // 5. CORRECCIÓN: Usar ProductFormComponent al crear el componente
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});