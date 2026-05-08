import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-gradient-to-r from-emerald-900 via-teal-900 to-lime-900 text-white">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center gap-2 mb-4">
              <img src="/assets/logo-icon.svg" alt="ShopNova" class="w-10 h-10" />
              <span class="text-xl font-bold">ShopNova</span>
            </div>
            <p class="text-emerald-200 text-sm">
              Tu tienda online de confianza para productos del hogar, limpieza y más.
            </p>
          </div>

          <div>
            <h4 class="font-bold mb-4">Productos</h4>
            <ul class="space-y-2 text-emerald-200 text-sm">
              <li><a routerLink="/products" class="hover:text-white transition-colors">Limpieza</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Cocina</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Aseo Personal</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold mb-4">Cuenta</h4>
            <ul class="space-y-2 text-emerald-200 text-sm">
              <li><a routerLink="/auth/login" class="hover:text-white transition-colors">Iniciar Sesión</a></li>
              <li><a routerLink="/auth/register" class="hover:text-white transition-colors">Registrarse</a></li>
              <li><a routerLink="/cart" class="hover:text-white transition-colors">Mi Carrito</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold mb-4">Contacto</h4>
            <ul class="space-y-2 text-emerald-200 text-sm">
              <li>contact&#64;shopnova.com</li>
              <li>+1 234 567 890</li>
              <li>Lunes - Viernes: 9am - 6pm</li>
            </ul>
          </div>
        </div>

        <div class="border-t border-emerald-800 mt-8 pt-8 text-center text-emerald-300 text-sm">
          <p>&copy; 2026 ShopNova. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}