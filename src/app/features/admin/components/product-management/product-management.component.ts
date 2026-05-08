import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { selectAdminProducts, selectAdminLoading } from '../../store/admin.selectors';
import { loadAdminProducts } from '../../store/admin.actions';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, ButtonComponent, InputComponent, ModalComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex items-center justify-between mb-8">
          <div>
            <a routerLink="/admin" class="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-4 transition-colors">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Volver
            </a>
            <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Gestionar Productos
            </h1>
          </div>
          <app-button (onClick)="openModal()" variant="primary">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Nuevo Producto
          </app-button>
        </div>

        @if (loading$ | async) {
          <div class="flex justify-center py-20">
            <div class="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        } @else {
          <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden">
            <table class="w-full">
              <thead class="bg-emerald-50">
                <tr>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Imagen</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Nombre</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Categoría</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Precio</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Stock</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-emerald-100">
                @for (product of products$ | async; track product.id) {
                  <tr class="hover:bg-emerald-50/50 transition-colors">
                    <td class="px-6 py-4">
                      <img [src]="product.image_url" [alt]="product.name" class="w-16 h-16 object-cover rounded-lg" />
                    </td>
                    <td class="px-6 py-4 font-medium text-gray-800">{{ product.name }}</td>
                    <td class="px-6 py-4">
                      <span class="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                        {{ product.category }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-emerald-600 font-semibold">\${{ product.price.toFixed(2) }}</td>
                    <td class="px-6 py-4 text-gray-600">{{ product.stock }}</td>
                    <td class="px-6 py-4">
                      <div class="flex gap-2">
                        <button
                          (click)="editProduct(product)"
                          class="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                          </svg>
                        </button>
                        <button
                          (click)="deleteProduct(product.id)"
                          class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        <app-modal [isOpen]="showModal" (onClose)="closeModal()">
          <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">
              {{ editingProduct ? 'Editar' : 'Nuevo' }} Producto
            </h2>
            
            <app-input
              label="Nombre"
              placeholder="Nombre del producto"
              formControlName="name"
              [error]="getFieldError('name')"
            ></app-input>

            <app-input
              label="Descripción"
              placeholder="Descripción del producto"
              formControlName="description"
              [error]="getFieldError('description')"
            ></app-input>

            <app-input
              label="Precio"
              type="number"
              placeholder="0.00"
              formControlName="price"
              [error]="getFieldError('price')"
            ></app-input>

            <app-input
              label="Categoría"
              placeholder="Categoría"
              formControlName="category"
              [error]="getFieldError('category')"
            ></app-input>

            <app-input
              label="URL de Imagen"
              placeholder="https://..."
              formControlName="image"
              [error]="getFieldError('image')"
            ></app-input>

            <app-input
              label="Stock"
              type="number"
              placeholder="0"
              formControlName="stock"
              [error]="getFieldError('stock')"
            ></app-input>

            <div class="flex gap-4 mt-6">
              <app-button type="submit" variant="primary" class="flex-1">
                {{ editingProduct ? 'Actualizar' : 'Crear' }}
              </app-button>
              <app-button (onClick)="closeModal()" variant="secondary" class="flex-1">
                Cancelar
              </app-button>
            </div>
          </form>
        </app-modal>
      </div>
    </div>
  `
})
export class ProductManagementComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  products$ = this.store.select(selectAdminProducts);
  loading$ = this.store.select(selectAdminLoading);

  productForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required]],
    image: ['', [Validators.required]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  showModal = false;
  editingProduct: unknown = null;

  ngOnInit(): void {
    this.store.dispatch(loadAdminProducts({}));
  }

  openModal(): void {
    this.editingProduct = null;
    this.productForm.reset();
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingProduct = null;
  }

  getFieldError(field: string): string {
    const control = this.productForm.get(field);
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'Este campo es requerido';
      if (control.errors['min']) return 'Valor mínimo inválido';
    }
    return '';
  }

  editProduct(product: unknown): void {
    this.editingProduct = product;
    this.productForm.patchValue(product as Record<string, unknown>);
    this.showModal = true;
  }

  deleteProduct(id: string): void {
    console.log('Delete:', id);
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      console.log('Submit:', this.productForm.value);
      this.closeModal();
    }
  }
}