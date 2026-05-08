import { createAction, props } from '@ngrx/store';
import { Order, OrderListResponse, Product, CreateProductData } from '../../../core/models';

export const loadDashboardStats = createAction('[Admin] Load Dashboard Stats');
export const loadDashboardStatsSuccess = createAction(
  '[Admin] Load Dashboard Stats Success',
  props<{ totalProducts: number; totalOrders: number; totalUsers: number; revenue: number }>()
);
export const loadDashboardStatsFailure = createAction(
  '[Admin] Load Dashboard Stats Failure',
  props<{ error: string }>()
);

export const loadOrders = createAction(
  '[Admin] Load Orders',
  props<{ page?: number; limit?: number }>()
);

export const loadOrdersSuccess = createAction(
  '[Admin] Load Orders Success',
  props<{ orders: Order[]; total: number; page: number; limit: number }>()
);

export const loadOrdersFailure = createAction(
  '[Admin] Load Orders Failure',
  props<{ error: string }>()
);

export const updateOrderStatus = createAction(
  '[Admin] Update Order Status',
  props<{ orderId: string; status: Order['status'] }>()
);

export const updateOrderStatusSuccess = createAction(
  '[Admin] Update Order Status Success',
  props<{ order: Order }>()
);

export const updateOrderStatusFailure = createAction(
  '[Admin] Update Order Status Failure',
  props<{ error: string }>()
);

export const loadAdminProducts = createAction(
  '[Admin] Load Admin Products',
  props<{ page?: number; limit?: number }>()
);

export const loadAdminProductsSuccess = createAction(
  '[Admin] Load Admin Products Success',
  props<{ products: Product[]; total: number }>()
);

export const loadAdminProductsFailure = createAction(
  '[Admin] Load Admin Products Failure',
  props<{ error: string }>()
);