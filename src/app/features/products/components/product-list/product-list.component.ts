import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectProducts, selectProductsLoading, selectProductsTotal, selectProductsPage } from '../../store/product.selectors';
import { loadProducts } from '../../store/product.actions';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, CardComponent, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600 bg-clip-text text-transparent mb-4">
            Nuestros Productos
          </h1>
          <p class="text-gray-600 text-lg">Explora nuestra colección única</p>
        </div>

        @if (loading$ | async) {
          <div class="flex justify-center items-center py-20">
            <div class="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            @for (product of products$ | async; track product.id) {
              <app-card
                [image]="product.image_url"
                [title]="product.name"
                [description]="product.description"
                [price]="product.price"
                [category]="product.category"
                [id]="product.id"
              ></app-card>
            }
          </div>

          @if ((total$ | async) ?? 0 > 0) {
            <div class="flex justify-center mt-12 gap-2">
              @for (page of [].constructor(getPageCount((total$ | async) ?? 0)); track $index) {
                <button
                  (click)="onPageChange($index + 1)"
                  class="w-10 h-10 rounded-full transition-all duration-300"
                  [class.bg-emerald-600]="(page$ | async) === $index + 1"
                  [class.text-white]="(page$ | async) === $index + 1"
                  [class.bg-white]="(page$ | async) !== $index + 1"
                  [class.text-emerald-600]="(page$ | async) !== $index + 1"
                  [class.hover:bg-emerald-100]="(page$ | async) !== $index + 1"
                >
                  {{ $index + 1 }}
                </button>
              }
            </div>
          }
        }
      </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private readonly store = inject(Store);

  products$ = this.store.select(selectProducts);
  loading$ = this.store.select(selectProductsLoading);
  total$ = this.store.select(selectProductsTotal);
  page$ = this.store.select(selectProductsPage);

  ngOnInit(): void {
    this.store.dispatch(loadProducts({}));

  }

  getPageCount(total: number): number {
    return Math.ceil(total / 10);
  }

  onPageChange(page: number): void {
    this.store.dispatch(loadProducts({ page }));
  }
}