import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Order, OrderListResponse } from '../../../core/models';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  revenue: number;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly api = inject(ApiService);

  getDashboardStats(): Observable<DashboardStats> {
    return this.api.get<DashboardStats>('/admin/stats');
  }

  getOrders(page = 1, limit = 10): Observable<OrderListResponse> {
    return this.api.get<OrderListResponse>('/admin/orders', { page, limit });
  }

  updateOrderStatus(orderId: string, status: Order['status']): Observable<Order> {
    return this.api.patch<Order>(`/admin/orders/${orderId}`, { status });
  }

  deleteProduct(id: string): Observable<void> {
    return this.api.delete<void>(`/products/${id}`);
  }
}