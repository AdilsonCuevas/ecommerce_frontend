import { Injectable } from '@angular/core';
import { Base64Service } from '../../../core/services/base64.service';

interface CartItem {
  product: { id: string; name: string; price: number; image: string };
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly CART_KEY = 'cart';

  constructor(private base64Service: Base64Service) {}

  getCart(): CartItem[] {
    const cartData = localStorage.getItem(this.CART_KEY);
    if (!cartData) return [];
    try {
      return this.base64Service.decodeJson<CartItem[]>(cartData);
    } catch {
      return [];
    }
  }

  saveCart(items: CartItem[]): void {
    localStorage.setItem(this.CART_KEY, this.base64Service.encodeJson(items));
  }

  clearCart(): void {
    localStorage.removeItem(this.CART_KEY);
  }
}