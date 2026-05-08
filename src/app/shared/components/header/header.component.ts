import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated, selectUserName, selectUserRole } from '../../../features/auth/store/auth.selectors';
import { selectCartItemCount } from '../../../features/cart/store/cart.selectors';
import { logout } from '../../../features/auth/store/auth.actions';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-emerald-100">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <a routerLink="/" class="flex items-center gap-2">
            <img src="/assets/logo-icon.svg" alt="ShopNova" class="w-10 h-10" />
            <span class="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              ShopNova
            </span>
          </a>

          <nav class="hidden md:flex items-center gap-6">
            <a routerLink="/products" class="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Productos
            </a>
            @if (isAuthenticated$ | async) {
              <a routerLink="/cart" class="relative text-gray-600 hover:text-emerald-600 transition-colors font-medium">
                Carrito
                @if ((cartCount$ | async) ?? 0 > 0) {
                  <span class="absolute -top-2 -right-3 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center">
                    {{ cartCount$ | async }}
                  </span>
                }
              </a>
              @if ((userRole$ | async) === 'admin') {
                <a routerLink="/admin" class="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
                  Admin
                </a>
              }
            }
          </nav>

          <div class="flex items-center gap-4">
            @if (isAuthenticated$ | async) {
              <span class="text-sm text-gray-600 hidden sm:block">
                {{ userName$ | async }}
              </span>
              <button
                (click)="onLogout()"
                class="text-sm text-red-500 hover:text-red-600 transition-colors"
              >
                Cerrar Sesión
              </button>
            } @else {
              <a
                routerLink="/auth/login"
                class="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
              >
                Iniciar Sesión
              </a>
              <a
                routerLink="/auth/register"
                class="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-teal-600 transition-all shadow-md hover:shadow-lg"
              >
                Registrarse
              </a>
            }
          </div>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  private readonly store = inject(Store);

  cartCount$ = this.store.select(selectCartItemCount);
  isAuthenticated$ = this.store.select(selectIsAuthenticated);
  userName$ = this.store.select(selectUserName);
  userRole$ = this.store.select(selectUserRole);

  onLogout(): void {
    this.store.dispatch(logout());
  }
}