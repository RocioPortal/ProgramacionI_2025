import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../interfaces/product.interfaces';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { getProductImage } from '../../utils/image-helper';
import { CartService } from '../../services/cart'; // <-- 1. IMPORTA EL CART SERVICE
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Input() listStyle: 'card' | 'row' = 'card';
  @Input() userRole: 'cliente' | 'admin' | 'empleado' = 'cliente';
  @Output() productSelect = new EventEmitter<Product>();

  public getProductImage = getProductImage;

  // 2. INYECTA EL CART SERVICE
  constructor(private cartService: CartService, private auth: AuthService, private router: Router) { }

  onProductClick(product: Product) {
    this.productSelect.emit(product);
  }

  // 3. AÑADE LA FUNCIÓN 'addToCart'
  addToCart(product: Product) {
    if (!(product as any).disponible) return;

    if (!this.auth.isLoggedIn()) {
      if (confirm('Para hacer un pedido tenés que iniciar sesión o registrarte. ¿Querés hacerlo ahora?')) {
        this.router.navigate(['/login']);
      }
      return;
    }

    this.cartService.addProduct(product);
    alert(`${product.nombre} añadido al carrito!`);
  }
}