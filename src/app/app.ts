// src/app/app.ts

import { Component } from '@angular/core';
import { Product } from './product.interface';
import { ProductFormComponent } from './product-form/product-form'; // Sin .ts
import { ProductListComponent } from './product-list/product-list';
import { CommonModule } from '@angular/common'; 
// Importamos FormsModule para usar [(ngModel)] en el filtro de app.html
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // 💡 IMPORTANTE: Añadir FormsModule para el filtro de precio en app.html
  imports: [ProductFormComponent, ProductListComponent, CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'MiniCatálogoApp';

  products: Product[] = [];
  private nextId: number = 1;
  
  // === VARIABLES PARA LAS ACTIVIDADES EXTRA ===
  maxPrice: number | null = null; // Filtro de precio (ngModel)
  sortKey: 'none' | 'asc' | 'desc' = 'none'; // Clave para ordenar

  /**
   * ✔️ GETTER: Filtra y Ordena los productos
   * Esta es la lista que se pasa a ProductListComponent
   */
  get filteredProducts(): Product[] {
    // 1. Aplicar el filtro de precio
    let list = this.products;
    if (this.maxPrice !== null && this.maxPrice > 0) {
      list = list.filter(p => p.price <= this.maxPrice!);
    }

    // 2. Aplicar el ordenamiento
    if (this.sortKey === 'asc') {
      // Usamos [...list] para crear una copia y no modificar el array original (products)
      return [...list].sort((a, b) => a.price - b.price); // Ascendente
    } else if (this.sortKey === 'desc') {
      return [...list].sort((a, b) => b.price - a.price); // Descendente
    }

    return list; // Sin ordenar
  }

  /**
   * ✔️ GETTER: Muestra el Total de Precios
   */
  get totalSum(): number {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  /**
   * ✔️ Función para cambiar el estado de ordenamiento
   */
  sortProducts(key: 'asc' | 'desc'): void {
    this.sortKey = key;
  }


  // === FUNCIONES BÁSICAS (Originales) ===

  addProduct(productData: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      ...productData,
      id: this.nextId++
    };
    this.products = [...this.products, newProduct];
  }

  deleteProduct(idToDelete: number): void {
    this.products = this.products.filter(p => p.id !== idToDelete);
  }
}