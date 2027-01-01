import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { getProductImage } from '../../../utils/image-helper';

@Component({
  selector: 'app-top',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './top.html',
  styleUrl: './top.css'
})
export class Top implements OnInit {
  productos: any[] = [];
  totalResenas = 0;
  getImagen = getProductImage;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getTop().subscribe(t => {
      this.productos = t;
      // Suma las reseñas de los productos del Top
      this.totalResenas = t.reduce((suma, p) => suma + p.cantidad_valoraciones, 0);
    });
  }
}