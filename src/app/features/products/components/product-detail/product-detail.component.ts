import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectSelectedProduct, selectProductsLoading } from '../../store/product.selectors';
import { loadProduct, clearSelectedProduct } from '../../store/product.actions';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { addToCart } from '../../../cart/store/cart.actions';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  template: `
    @if (loading$ | async) {
      <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50">
        <div class="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    } @else if (product$ | async; as product) {
      <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
        <div class="max-w-6xl mx-auto">
          <a routerLink="/products" class="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-8 transition-colors">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Volver a Productos
          </a>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div class="relative group">
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <img
                [src]="product.image_url"
                [alt]="product.name"
                class="relative w-full h-96 md:h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>

            <div class="flex flex-col justify-center">
              <span class="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium w-fit mb-4">
                {{ product.category }}
              </span>
              
              <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                {{ product.name }}
              </h1>

              <p class="text-gray-600 text-lg leading-relaxed mb-4">
                {{ product.description }}
              </p>
              
              <p class="text-2xl md:text-2xl font-bold bg-gradient-to-r from-emerald-400 mb-4">
                $ {{ product.price }}
              </p>

              <div class="flex items-center gap-4 mb-8">
                <div class="flex items-center bg-white rounded-xl shadow-md">
                  <button
                    (click)="decrementQuantity()"
                    class="w-12 h-12 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-l-xl transition-colors"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                    </svg>
                  </button>
                  <span class="w-12 text-center font-semibold text-gray-800">{{ quantity }}</span>
                  <button
                    (click)="incrementQuantity()"
                    class="w-12 h-12 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-r-xl transition-colors"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                  </button>
                </div>

                <span class="text-gray-500">
                  {{ product.stock }} disponibles
                </span>
              </div>

              <app-button
                (onClick)="onAddToCart(product.id)"
                [disabled]="product.stock === 0"
                variant="primary"
                class="w-full md:w-auto"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 8a2 2 0 100-4 2 2 0 000 4z"></path>
                </svg>
                Agregar al Carrito
              </app-button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class ProductDetailComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  product$ = this.store.select(selectSelectedProduct);
  loading$ = this.store.select(selectProductsLoading);
  quantity = 1;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.store.dispatch(loadProduct({ id }));
    }

    this.product$.subscribe(data => {
      console.log('PRODUCT:', data?.description);
    });

  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  onAddToCart(productId: string): void {
    //this.store.dispatch(addToCart({ productId, quantity: this.quantity }));
  }
}