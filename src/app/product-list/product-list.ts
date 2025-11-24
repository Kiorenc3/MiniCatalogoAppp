// src/app/product-list/product-list.ts

import { Component, Input, Output, EventEmitter } from '@angular/core';
// Ajusta la ruta si el modelo no está en '../models/'
import { Product } from '../product.interface';
import { CommonModule, CurrencyPipe } from '@angular/common'; 

@Component({
  selector: 'app-product-list',
  standalone: true, 
  // Importa CommonModule para usar *ngFor y CurrencyPipe
  imports: [CommonModule, CurrencyPipe], 
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
// ¡ESTO ES LO IMPORTANTE! Exportar la clase con el nombre correcto.
export class ProductListComponent {
  // 1. Recibe la lista de productos vía @Input()
  @Input() products: Product[] = [];

  // 2. Emite el id del producto a eliminar usando @Output()
  @Output() productDeleted = new EventEmitter<number>();

  deleteProduct(id: number): void {
    // Emitir el ID que el padre usará para eliminar
    this.productDeleted.emit(id);
  }
}