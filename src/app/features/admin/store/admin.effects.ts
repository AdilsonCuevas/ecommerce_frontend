import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError, exhaustMap } from 'rxjs/operators';
import { AdminService } from '../services/admin.service';
import { ProductService } from '../../products/services/product.service';
import * as AdminActions from './admin.actions';

@Injectable()
export class AdminEffects {
  private readonly actions$ = inject(Actions);
  private readonly adminService = inject(AdminService);
  private readonly productService = inject(ProductService);

  loadDashboardStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminActions.loadDashboardStats),
      switchMap(() =>
        this.adminService.getDashboardStats().pipe(
          map((stats) => AdminActions.loadDashboardStatsSuccess(stats)),
          catchError((error) =>
            of(AdminActions.loadDashboardStatsFailure({ error: error.message }))
          )
        )
      )
    )
  );

  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminActions.loadOrders),
      switchMap(({ page, limit }) =>
        this.adminService.getOrders(page, limit).pipe(
          map((response) => AdminActions.loadOrdersSuccess({
            orders: response.orders,
            total: response.total,
            page: response.page,
            limit: response.limit,
          })),
          catchError((error) =>
            of(AdminActions.loadOrdersFailure({ error: error.message }))
          )
        )
      )
    )
  );

  updateOrderStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminActions.updateOrderStatus),
      exhaustMap(({ orderId, status }) =>
        this.adminService.updateOrderStatus(orderId, status).pipe(
          map((order) => AdminActions.updateOrderStatusSuccess({ order })),
          catchError((error) =>
            of(AdminActions.updateOrderStatusFailure({ error: error.message }))
          )
        )
      )
    )
  );

  loadAdminProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminActions.loadAdminProducts),
      switchMap(({ page, limit }) =>
        this.productService.getProducts(page, limit).pipe(
          map((response) => AdminActions.loadAdminProductsSuccess({
            products: response.data,
            total: response.total,
          })),
          catchError((error) =>
            of(AdminActions.loadAdminProductsFailure({ error: error.message }))
          )
        )
      )
    )
  );
}