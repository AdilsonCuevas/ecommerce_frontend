import { createReducer, on } from '@ngrx/store';
import { CartItem, addToCartSuccess, removeFromCart, updateCartItemQuantity, clearCartSuccess, loadCartSuccess, checkoutSuccess } from './cart.actions';

export interface CartState {
  items: CartItem[];
  loading: boolean;
  error: string | null;
}

export const initialState: CartState = {
  items: [],
  loading: false,
  error: null,
};

export const cartReducer = createReducer(
  initialState,
  on(addToCartSuccess, (state, { product, quantity }) => {
    const existingItem = state.items.find((item) => item.product.id === product.id);
    if (existingItem) {
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      };
    }
    return {
      ...state,
      items: [...state.items, { product, quantity }],
    };
  }),
  on(removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter((item) => item.product.id !== productId),
  })),
  on(updateCartItemQuantity, (state, { productId, quantity }) => ({
    ...state,
    items: state.items.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    ),
  })),
  on(clearCartSuccess, () => initialState),
  on(loadCartSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false,
  })),
  on(checkoutSuccess, () => initialState)
);