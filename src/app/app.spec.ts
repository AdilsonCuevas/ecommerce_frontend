import { TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { authReducer } from './features/auth/store/auth.reducer';
import { productReducer } from './features/products/store/product.reducer';
import { cartReducer } from './features/cart/store/cart.reducer';
import { adminReducer } from './features/admin/store/admin.reducer';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideStore({
          auth: authReducer,
          products: productReducer,
          cart: cartReducer,
          admin: adminReducer,
        }),
        provideEffects([]),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});