// src/app/product-form/product-form.ts

import { Component, Output, EventEmitter } from '@angular/core';
// RUTA ARREGLADA: Subimos un nivel (..), y accedemos directamente al archivo product.interface
import { Product } from '../product.interface';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-product-form',
  standalone: true, 
  imports: [FormsModule], 
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent {
  // Variables enlazadas con [(ngModel)]
  newProductName: string = '';
  newProductPrice: number | null = null; 

  // Output para enviar el producto creado al padre
  @Output() productCreated = new EventEmitter<Omit<Product, 'id'>>();

  addProduct(): void {
    if (this.newProductName && this.newProductPrice !== null && this.newProductPrice > 0) {
      const newProductData = {
        name: this.newProductName,
        price: this.newProductPrice
      };

      // Emitir el nuevo producto
      this.productCreated.emit(newProductData);

      // Limpiar el formulario
      this.newProductName = '';
      this.newProductPrice = null;
    }
  }
}