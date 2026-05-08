import { createReducer, on } from '@ngrx/store';
import { Order, Product } from '../../../core/models';
import * as AdminActions from './admin.actions';

export interface AdminState {
  dashboardStats: {
    totalProducts: number;
    totalOrders: number;
    totalUsers: number;
    revenue: number;
  } | null;
  orders: Order[];
  ordersTotal: number;
  ordersPage: number;
  ordersLimit: number;
  adminProducts: Product[];
  adminProductsTotal: number;
  loading: boolean;
  error: string | null;
}

export const initialState: AdminState = {
  dashboardStats: null,
  orders: [],
  ordersTotal: 0,
  ordersPage: 1,
  ordersLimit: 10,
  adminProducts: [],
  adminProductsTotal: 0,
  loading: false,
  error: null,
};

export const adminReducer = createReducer(
  initialState,
  on(AdminActions.loadDashboardStats, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AdminActions.loadDashboardStatsSuccess, (state, { totalProducts, totalOrders, totalUsers, revenue }) => ({
    ...state,
    dashboardStats: { totalProducts, totalOrders, totalUsers, revenue },
    loading: false,
  })),
  on(AdminActions.loadDashboardStatsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(AdminActions.loadOrders, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AdminActions.loadOrdersSuccess, (state, { orders, total, page, limit }) => ({
    ...state,
    orders,
    ordersTotal: total,
    ordersPage: page,
    ordersLimit: limit,
    loading: false,
  })),
  on(AdminActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(AdminActions.updateOrderStatusSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map((o) => (o.id === order.id ? order : o)),
  })),
  on(AdminActions.loadAdminProductsSuccess, (state, { products, total }) => ({
    ...state,
    adminProducts: products,
    adminProductsTotal: total,
    loading: false,
  }))
);