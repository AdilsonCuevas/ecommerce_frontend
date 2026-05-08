import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectProducts } from '../../../products/store/product.selectors';
import { loadProducts } from '../../../products/store/product.actions';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CardComponent, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50">
      <section class="relative py-20 md:py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 opacity-30">
          <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-300 rounded-full blur-[100px] animate-pulse"></div>
          <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-300 rounded-full blur-[100px] animate-pulse delay-700"></div>
        </div>

        <div class="relative max-w-7xl mx-auto text-center">
          <h1 class="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600 bg-clip-text text-transparent mb-6 animate-hero">
            Bienvenido a ShopNova
          </h1>
          <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Tu destino definitivo para productos del hogar, limpieza y más. 
            Calidad premium, precios accesibles.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/products">
              <app-button variant="primary" class="text-lg px-8 py-4">
                Explorar Productos
              </app-button>
            </a>
            <a routerLink="/auth/register">
              <app-button variant="secondary" class="text-lg px-8 py-4">
                Crear Cuenta
              </app-button>
            </a>
          </div>
        </div>
      </section>

      <section class="py-16 px-4">
        <div class="max-w-7xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Productos Destacados
            </h2>
            <p class="text-gray-600">Los mejores productos seleccionados para ti</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (product of products$ | async; track product.id; let i = $index) {
              @if (i < 4) {
                <app-card
                  [id]="product.id"
                  [image]="product.image_url"
                  [title]="product.name"
                  [description]="product.description"
                  [price]="product.price"
                  [category]="product.category"
                ></app-card>
              }
            }
          </div>

          <div class="text-center mt-12">
            <a routerLink="/products">
              <app-button variant="primary">
                Ver Todos los Productos
              </app-button>
            </a>
          </div>
        </div>
      </section>

      <section class="py-16 px-4 bg-white/50">
        <div class="max-w-7xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center p-8">
              <div class="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-2xl flex items-center justify-center">
                <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Calidad Garantizada</h3>
              <p class="text-gray-600">Productos seleccionados de las mejores marcas</p>
            </div>

            <div class="text-center p-8">
              <div class="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-2xl flex items-center justify-center">
                <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Precios Accesibles</h3>
              <p class="text-gray-600">Las mejores ofertas en productos esenciales</p>
            </div>

            <div class="text-center p-8">
              <div class="w-16 h-16 mx-auto mb-4 bg-lime-100 rounded-2xl flex items-center justify-center">
                <svg class="w-8 h-8 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Envío Rápido</h3>
              <p class="text-gray-600">Entrega segura a la puerta de tu casa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    @keyframes hero {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-hero { animation: hero 0.6s ease-out; }
  `]
})
export class HomeComponent implements OnInit {
  private readonly store = inject(Store);

  products$ = this.store.select(selectProducts);

  ngOnInit(): void {
    this.store.dispatch(loadProducts({ page: 1, limit: 4 }));
  }
}