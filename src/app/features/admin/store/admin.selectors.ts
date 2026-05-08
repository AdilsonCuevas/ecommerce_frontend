import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AdminState } from './admin.reducer';

export const selectAdminState = createFeatureSelector<AdminState>('admin');

export const selectDashboardStats = createSelector(
  selectAdminState,
  (state) => state.dashboardStats
);

export const selectOrders = createSelector(
  selectAdminState,
  (state) => state.orders
);

export const selectOrdersTotal = createSelector(
  selectAdminState,
  (state) => state.ordersTotal
);

export const selectAdminProducts = createSelector(
  selectAdminState,
  (state) => state.adminProducts
);

export const selectAdminProductsTotal = createSelector(
  selectAdminState,
  (state) => state.adminProductsTotal
);

export const selectAdminLoading = createSelector(
  selectAdminState,
  (state) => state.loading
);

export const selectAdminError = createSelector(
  selectAdminState,
  (state) => state.error
);