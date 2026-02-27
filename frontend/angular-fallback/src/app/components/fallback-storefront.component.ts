import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductApiService } from '../services/product-api.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-fallback-storefront',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="fallback-shell">
      <h2>Angular Fallback Storefront</h2>
      <p *ngIf="loading">Loading products...</p>
      <article *ngFor="let product of products" class="fallback-card">
        <h3>{{ product.name }}</h3>
        <p>{{ product.description }}</p>
        <strong>{{ product.currency }} {{ product.price }}</strong>
      </article>
    </section>
  `,
  styles: [
    `
      .fallback-shell { padding: 1rem; }
      .fallback-card { border: 1px solid #eee; margin-bottom: .75rem; padding: .75rem; border-radius: .5rem; }
    `
  ]
})
export class FallbackStorefrontComponent implements OnInit {
  private readonly api = inject(ProductApiService);

  products: Product[] = [];
  loading = true;

  ngOnInit(): void {
    this.api.getProducts().subscribe((products) => {
      this.products = products;
      this.loading = false;
    });
  }
}
