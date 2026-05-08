import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectOrders, selectOrdersTotal, selectAdminLoading } from '../../store/admin.selectors';
import { loadOrders, updateOrderStatus } from '../../store/admin.actions';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="mb-8">
          <a routerLink="/admin" class="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-4 transition-colors">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Volver
          </a>
          <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Gestionar Pedidos
          </h1>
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
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">ID</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Cliente</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Total</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Estado</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Fecha</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-emerald-100">
                @for (order of orders$ | async; track order.id) {
                  <tr class="hover:bg-emerald-50/50 transition-colors">
                    <td class="px-6 py-4 font-medium text-gray-800">{{ order.id.slice(0, 8) }}</td>
                    <td class="px-6 py-4 text-gray-600">{{ order.user.name }}</td>
                    <td class="px-6 py-4 text-emerald-600 font-semibold">\${{ order.total.toFixed(2) }}</td>
                    <td class="px-6 py-4">
                      <select
                        (change)="onStatusChange(order.id, $any($event.target).value)"
                        [value]="order.status"
                        class="px-3 py-1 rounded-full text-sm font-medium"
                        [class.bg-yellow-100]="order.status === 'pending'"
                        [class.text-yellow-700]="order.status === 'pending'"
                        [class.bg-blue-100]="order.status === 'processing'"
                        [class.text-blue-700]="order.status === 'processing'"
                        [class.bg-purple-100]="order.status === 'shipped'"
                        [class.text-purple-700]="order.status === 'shipped'"
                        [class.bg-green-100]="order.status === 'delivered'"
                        [class.text-green-700]="order.status === 'delivered'"
                        [class.bg-red-100]="order.status === 'cancelled'"
                        [class.text-red-700]="order.status === 'cancelled'"
                      >
                        <option value="pending">Pendiente</option>
                        <option value="processing">Procesando</option>
                        <option value="shipped">Enviado</option>
                        <option value="delivered">Entregado</option>
                        <option value="cancelled">Cancelado</option>
                      </select>
                    </td>
                    <td class="px-6 py-4 text-gray-500">{{ order.createdAt | date:'short' }}</td>
                    <td class="px-6 py-4">
                      <button class="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `
})
export class OrderManagementComponent implements OnInit {
  private readonly store = inject(Store);

  orders$ = this.store.select(selectOrders);
  total$ = this.store.select(selectOrdersTotal);
  loading$ = this.store.select(selectAdminLoading);

  ngOnInit(): void {
    this.store.dispatch(loadOrders({}));
  }

  onStatusChange(orderId: string, status: string): void {
    this.store.dispatch(updateOrderStatus({ orderId, status: status as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' }));
  }
}