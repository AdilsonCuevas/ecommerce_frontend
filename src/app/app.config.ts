import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { authReducer } from './features/auth/store/auth.reducer';
import { productReducer } from './features/products/store/product.reducer';
import { cartReducer } from './features/cart/store/cart.reducer';
import { adminReducer } from './features/admin/store/admin.reducer';
import { AuthEffects } from './features/auth/store/auth.effects';
import { ProductEffects } from './features/products/store/product.effects';
import { CartEffects } from './features/cart/store/cart.effects';
import { AdminEffects } from './features/admin/store/admin.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideStore({
      auth: authReducer,
      products: productReducer,
      cart: cartReducer,
      admin: adminReducer,
    }),
    provideEffects([AuthEffects, ProductEffects, CartEffects, AdminEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
      autoPause: true,
    }),
  ],
};