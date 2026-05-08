import { createAction, props } from '@ngrx/store';
import { Product } from '../../../core/models';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const addToCart = createAction(
  '[Cart] Add To Cart',
  props<{ productId: string; quantity: number }>()
);

export const addToCartSuccess = createAction(
  '[Cart] Add To Cart Success',
  props<{ product: Product; quantity: number }>()
);

export const addToCartFailure = createAction(
  '[Cart] Add To Cart Failure',
  props<{ error: string }>()
);

export const removeFromCart = createAction(
  '[Cart] Remove From Cart',
  props<{ productId: string }>()
);

export const updateCartItemQuantity = createAction(
  '[Cart] Update Item Quantity',
  props<{ productId: string; quantity: number }>()
);

export const clearCart = createAction('[Cart] Clear Cart');

export const clearCartSuccess = createAction('[Cart] Clear Cart Success');

export const loadCart = createAction('[Cart] Load Cart');

export const loadCartSuccess = createAction(
  '[Cart] Load Cart Success',
  props<{ items: CartItem[] }>()
);

export const loadCartFailure = createAction(
  '[Cart] Load Cart Failure',
  props<{ error: string }>()
);

export const checkout = createAction('[Cart] Checkout');

export const checkoutSuccess = createAction('[Cart] Checkout Success');

export const checkoutFailure = createAction(
  '[Cart] Checkout Failure',
  props<{ error: string }>()
);