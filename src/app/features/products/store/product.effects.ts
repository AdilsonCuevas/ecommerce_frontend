import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, switchMap } from 'rxjs/operators';
import { ProductService } from '../services/product.service';
import * as ProductActions from './product.actions';

@Injectable()
export class ProductEffects {
  private readonly actions$ = inject(Actions);
  private readonly productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      switchMap(({ page, limit, category }) =>
        this.productService.getProducts(page, limit, category).pipe(
          map((response) =>
            ProductActions.loadProductsSuccess({
              products: response.data,
              total: response.total,
              page: response.page,
              limit: response.limit,
            })
          ),
          catchError((error) =>
            of(ProductActions.loadProductsFailure({ error: error.message ?? 'Failed to load products' }))
          )
        )
      )
    )
  );

  loadProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProduct),
      switchMap(({ id }) =>
        this.productService.getProduct(id).pipe(
          map((response) => 
            ProductActions.loadProductSuccess({ 
              product: response
            })
          ),
          catchError((error) =>
            of(ProductActions.loadProductFailure({ error: error.message ?? 'Failed to load product' }))
          )
        )
      )
    )
  );

  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.createProduct),
      exhaustMap(({ data }) =>
        this.productService.createProduct(data).pipe(
          map((product) => ProductActions.createProductSuccess({ product })),
          catchError((error) =>
            of(ProductActions.createProductFailure({ error: error.message ?? 'Failed to create product' }))
          )
        )
      )
    )
  );

  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.updateProduct),
      exhaustMap(({ id, data }) =>
        this.productService.updateProduct(id, data).pipe(
          map((product) => ProductActions.updateProductSuccess({ product })),
          catchError((error) =>
            of(ProductActions.updateProductFailure({ error: error.message ?? 'Failed to update product' }))
          )
        )
      )
    )
  );

  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProduct),
      exhaustMap(({ id }) =>
        this.productService.deleteProduct(id).pipe(
          map(() => ProductActions.deleteProductSuccess({ id })),
          catchError((error) =>
            of(ProductActions.deleteProductFailure({ error: error.message ?? 'Failed to delete product' }))
          )
        )
      )
    )
  );
}