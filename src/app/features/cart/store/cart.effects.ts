import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, switchMap } from 'rxjs/operators';
import { ProductService } from '../../products/services/product.service';
import * as CartActions from './cart.actions';

@Injectable()
export class CartEffects {
  private readonly actions$ = inject(Actions);
  private readonly productService = inject(ProductService);

  addToCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCart),
      switchMap(({ productId }) =>
        this.productService.getProduct(productId).pipe(
          map((product) => CartActions.addToCartSuccess({ product, quantity: 1 })),
          catchError((error) =>
            of(CartActions.addToCartFailure({ error: error.message ?? 'Failed to add to cart' }))
          )
        )
      )
    )
  );

  clearCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.clearCart),
      map(() => CartActions.clearCartSuccess())
    )
  );

  checkout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.checkout),
      exhaustMap(() =>
        of(null).pipe(
          map(() => {
            localStorage.removeItem('cart');
            return CartActions.checkoutSuccess();
          }),
          catchError((error) =>
            of(CartActions.checkoutFailure({ error: error.message ?? 'Checkout failed' }))
          )
        )
      )
    )
  );
}