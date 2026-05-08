import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from './product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectProducts = createSelector(
  selectProductState,
  (state) => state.products
);

export const selectSelectedProduct = createSelector(
  selectProductState,
  (state) => state.selectedProduct
);

export const selectProductsTotal = createSelector(
  selectProductState,
  (state) => state.total
);

export const selectProductsPage = createSelector(
  selectProductState,
  (state) => state.page
);

export const selectProductsLimit = createSelector(
  selectProductState,
  (state) => state.limit
);

export const selectProductsLoading = createSelector(
  selectProductState,
  (state) => state.loading
);

export const selectProductsError = createSelector(
  selectProductState,
  (state) => state.error
);