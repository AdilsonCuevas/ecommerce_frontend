import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a 
      [routerLink]="['/products', id]" 
      class="group block bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div class="relative overflow-hidden">
        <img
          [src]="image"
          [alt]="title"
          class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>

      <div class="p-4">
        @if (category) {
          <span class="inline-block px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium mb-2">
            {{ category }}
          </span>
        }

        <h3 class="text-lg font-bold text-gray-800 mb-1 group-hover:text-emerald-600 transition-colors">
          {{ title }}
        </h3>

        <p class="text-gray-500 text-sm mb-3 line-clamp-2">
          {{ description || 'Sin descripción' }}
        </p>

        <div class="flex items-center justify-between">
          <span class="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            {{ formatPrice(price) }}
          </span>

          <span class="w-8 h-8 flex items-center justify-center bg-emerald-100 text-emerald-600 rounded-full group-hover:bg-emerald-600 group-hover:text-white transition-all">
            +
          </span>
        </div>
      </div>
    </a>
  `
})
export class CardComponent {

  @Input() id = ''; // puede ser uuid
  @Input() image = '';
  @Input() title = '';
  @Input() description = '';
  @Input() price: number | null = null;
  @Input() category = '';

  formatPrice(price: number | null): string {
    if (price === null || price === undefined) return '$0.00';
    return `$${Number(price).toFixed(2)}`;
  }
}