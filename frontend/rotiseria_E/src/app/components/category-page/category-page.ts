import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { Product as RealProduct } from '../../interfaces/product.interfaces';
import { AuthService } from '../../services/auth';
import { ProductService } from '../../services/product.service';
import { getProductImage } from '../../utils/image-helper';

interface Product {
  id_prod: number;
  name: string;
  description: string;
  price: number;
  image: string;
  descuento?: number;
  disponible?: boolean;
}

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-page.html',
  styleUrls: ['./category-page.css']
})
export class CategoryPage implements OnInit {

  categoryTitle: string = '';
  products: Product[] = [];

  private titulos: { [key: string]: string } = {
    pizzas: 'Pizzas', pastas: 'Pastas', entre_panes: 'Entre Panes',
    empanadas: 'Empanadas', bebidas: 'Bebidas', caserito: 'Caserito'
  };

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService,
    private productService: ProductService,
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.categoryTitle = this.titulos[id] || 'Categoría no encontrada';

    this.productService.getProducts(1, 100, { categoria: id })
      .subscribe(res => {
        this.products = res.productos.map((p: any) => ({
          id_prod: p.id_prod,
          name: p.nombre,
          description: p.descripcion || '',
          price: p.precio,
          image: getProductImage(p.nombre),
          descuento: p.descuento,
          disponible: p.disponible
        }));
      });
  }

  addToCart(product: Product) {
    if (!product.disponible) return;

    if (!this.auth.isLoggedIn()) {
      if (confirm('Para hacer un pedido tenés que iniciar sesión o registrarte. ¿Querés hacerlo ahora?')) {
        this.router.navigate(['/login']);
      }
      return;
    }

    const productToAdd: RealProduct = {
      id_prod: product.id_prod,
      nombre: product.name,
      descripcion: product.description,
      precio: product.price,
      disponible: true,
      ...({ descuento: product.descuento } as any)
    };

    this.cartService.addProduct(productToAdd);
    alert(`${product.name} añadido al carrito!`);
  }
}