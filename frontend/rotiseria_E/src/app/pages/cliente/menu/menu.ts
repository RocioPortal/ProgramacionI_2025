import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Navbar } from '../../../components/navbar/navbar';
import { ProductListComponent } from '../../../components/product-list/product-list';
import { getProductImage } from '../../../utils/image-helper';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, Navbar, ProductListComponent],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class Menu implements OnInit {

  categories = [
    { id: 'entre_panes', name: 'Entre Panes', imageUrl: 'assets/menu/entre_panes/hamburguesa.png' },
    { id: 'pizzas', name: 'Pizzas', imageUrl: 'assets/menu/pizzas/logo.png' },
    { id: 'empanadas', name: 'Empanadas', imageUrl: 'assets/menu/empanadas/logo.png' },
    { id: 'pastas', name: 'Pastas', imageUrl: 'assets/menu/pastas/ravioles.png' },
    { id: 'bebidas', name: 'Bebidas', imageUrl: 'assets/menu/bebidas/gaseosa.png' },
    { id: 'caserito', name: 'Caserito', imageUrl: 'assets/menu/caserito/logo.png' }
  ];

  productos: any[] = [];
  productosFiltrados: any[] = [];
  filtroNombre: string = '';
  mejor: any = null;
  getImagen = getProductImage;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.cargarProductos();
    // El primero del ranking se muestra en "Mejores calificados"
    this.productService.getTop().subscribe(t => this.mejor = t[0]);
  }

  cargarProductos(): void {
    this.productService.getProducts(1, 100).subscribe({
      next: (data: any) => {
        // Mostramos todos; los agotados salen como "Agotado"
        this.productos = data.productos || data;
        this.productosFiltrados = this.productos;
      },
      error: (error) => console.error('Error al cargar productos:', error)
    });
  }

  aplicarFiltros(texto: string): void {
    this.filtroNombre = texto;

    if (this.filtroNombre.trim() === '') {
      this.productosFiltrados = this.productos;
    } else {
      // Busca por nombre o por categoría
      this.productosFiltrados = this.productos.filter(producto =>
        `${producto.nombre} ${producto.categoria}`.toLowerCase().replace('_', ' ')
          .includes(this.filtroNombre.toLowerCase())
      );
    }
  }
}