import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../interfaces/product.interfaces';
import { ProductListComponent } from '../../../components/product-list/product-list';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-todos-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductListComponent, Navbar],
  templateUrl: './todos.html',
})
export class TodosPage implements OnInit {
  // Orden en el que se muestran las secciones
  private categorias = [
    { id: 'pizzas', titulo: 'Pizzas' },
    { id: 'entre_panes', titulo: 'Entre Panes' },
    { id: 'caserito', titulo: 'Caserito' },
    { id: 'pastas', titulo: 'Pastas' },
    { id: 'empanadas', titulo: 'Empanadas' },
    { id: 'bebidas', titulo: 'Bebidas' }
  ];

  secciones: { titulo: string; productos: Product[] }[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts(1, 100).subscribe(res => {
      // Agrupa los productos por categoría y omite las vacías
      this.secciones = this.categorias
        .map(c => ({
          titulo: c.titulo,
          productos: res.productos.filter((p: any) => p.categoria === c.id)
        }))
        .filter(s => s.productos.length > 0);
    });
  }
}