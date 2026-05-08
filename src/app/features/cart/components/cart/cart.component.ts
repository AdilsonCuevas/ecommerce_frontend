import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotal, selectCartLoading } from '../../store/cart.selectors';
import { removeFromCart, updateCartItemQuantity, clearCart, checkout } from '../../store/cart.actions';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <div class="flex items-center justify-between mb-8">
          <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Carrito de Compras
          </h1>
          <button
            (click)="onClearCart()"
            class="text-red-500 hover:text-red-600 transition-colors text-sm"
          >
            Vaciar Carrito
          </button>
        </div>

        @if ((items$ | async)?.length === 0) {
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-12 text-center">
            <div class="w-24 h-24 mx-auto mb-6 bg-emerald-100 rounded-full flex items-center justify-center">
              <svg class="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 8a2 2 0 100-4 2 2 0 000 4z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h2>
            <p class="text-gray-500 mb-6">Agrega productos para comenzar a comprar</p>
            <a routerLink="/products">
              <app-button variant="primary">Ver Productos</app-button>
            </a>
          </div>
        } @else {
          <div class="space-y-4">
            @for (item of items$ | async; track item.product.id) {
              <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-4 md:p-6 flex flex-col md:flex-row gap-4 md:items-center transition-all hover:shadow-xl">
                <img
                  [src]="item.product.image_url"
                  [alt]="item.product.name"
                  class="w-full md:w-24 h-24 object-cover rounded-xl"
                />
                
                <div class="flex-1">
                  <h3 class="text-lg font-bold text-gray-800">{{ item.product.name }}</h3>
                  <p class="text-emerald-600 font-semibold">\${{ item.product.price.toFixed(2) }}</p>
                </div>

                <div class="flex items-center gap-2">
                  <button
                    (click)="onUpdateQuantity(item.product.id, item.quantity - 1)"
                    class="w-8 h-8 flex items-center justify-center bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                    </svg>
                  </button>
                  <span class="w-8 text-center font-semibold">{{ item.quantity }}</span>
                  <button
                    (click)="onUpdateQuantity(item.product.id, item.quantity + 1)"
                    class="w-8 h-8 flex items-center justify-center bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                  </button>
                </div>

                <div class="flex items-center gap-4">
                  <span class="text-lg font-bold text-gray-800">
                    \${{ (item.product.price * item.quantity).toFixed(2) }}
                  </span>
                  <button
                    (click)="onRemoveFromCart(item.product.id)"
                    class="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>
            }
          </div>

          <div class="mt-8 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6">
            <div class="flex justify-between items-center mb-4">
              <span class="text-gray-600">Subtotal</span>
              <span class="text-2xl font-bold text-gray-800">\${{ (total$ | async)?.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between items-center mb-6">
              <span class="text-gray-600">Envío</span>
              <span class="text-emerald-600">Gratis</span>
            </div>
            <div class="border-t border-gray-200 pt-4 mb-6">
              <div class="flex justify-between items-center">
                <span class="text-xl font-bold text-gray-800">Total</span>
                <span class="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  \${{ (total$ | async)?.toFixed(2) }}
                </span>
              </div>
            </div>
            <app-button
              (onClick)="onCheckout()"
              [loading]="(loading$ | async) ?? false"
              variant="primary"
              class="w-full"
            >
              Finalizar Compra
            </app-button>
          </div>
        }
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
  private readonly store = inject(Store);

  items$ = this.store.select(selectCartItems);
  total$ = this.store.select(selectCartTotal);
  loading$ = this.store.select(selectCartLoading);

  ngOnInit(): void {}

  onRemoveFromCart(productId: string): void {
    this.store.dispatch(removeFromCart({ productId }));
  }

  onUpdateQuantity(productId: string, quantity: number): void {
    if (quantity > 0) {
      this.store.dispatch(updateCartItemQuantity({ productId, quantity }));
    } else {
      this.store.dispatch(removeFromCart({ productId }));
    }
  }

  onClearCart(): void {
    this.store.dispatch(clearCart());
  }

  onCheckout(): void {
    this.store.dispatch(checkout());
  }
}