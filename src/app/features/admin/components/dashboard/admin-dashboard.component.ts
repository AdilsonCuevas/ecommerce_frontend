import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectDashboardStats, selectAdminLoading } from '../../store/admin.selectors';
import { loadDashboardStats } from '../../store/admin.actions';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Panel de Administración
          </h1>
          <p class="text-gray-600 mt-2">Gestiona tu tienda desde aquí</p>
        </div>

        @if (loading$ | async) {
          <div class="flex justify-center py-20">
            <div class="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        } @else if (stats$ | async; as stats) {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                  </svg>
                </div>
              </div>
              <p class="text-gray-500 text-sm">Productos</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.totalProducts }}</p>
            </div>

            <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                  </svg>
                </div>
              </div>
              <p class="text-gray-500 text-sm">Pedidos</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.totalOrders }}</p>
            </div>

            <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 bg-lime-100 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
              </div>
              <p class="text-gray-500 text-sm">Usuarios</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.totalUsers }}</p>
            </div>

            <div class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <p class="text-gray-500 text-sm">Ingresos</p>
              <p class="text-3xl font-bold text-gray-800">\${{ stats.revenue.toFixed(2) }}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a routerLink="/admin/products" class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all group">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Gestionar Productos</h3>
                  <p class="text-gray-500">Agrega, edita o elimina productos</p>
                </div>
              </div>
            </a>

            <a routerLink="/admin/orders" class="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all group">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Gestionar Pedidos</h3>
                  <p class="text-gray-500">Ver y actualizar pedidos</p>
                </div>
              </div>
            </a>
          </div>
        }
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  private readonly store = inject(Store);

  stats$ = this.store.select(selectDashboardStats);
  loading$ = this.store.select(selectAdminLoading);

  ngOnInit(): void {
    this.store.dispatch(loadDashboardStats());
  }
}