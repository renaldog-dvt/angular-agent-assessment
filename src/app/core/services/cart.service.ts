import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly cartItemsByProductId = signal<Record<number, CartItem>>({});

  readonly items = computed(() => Object.values(this.cartItemsByProductId()));
  readonly totalItems = computed(() => this.items().reduce((total, item) => total + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((total, item) => total + item.product.price * item.quantity, 0));

  addToCart(product: Product): void {
    this.cartItemsByProductId.update((items) => {
      const existing = items[product.id];
      return {
        ...items,
        [product.id]: {
          product,
          quantity: existing ? existing.quantity + 1 : 1
        }
      };
    });
  }

  decreaseQuantity(productId: number): void {
    this.cartItemsByProductId.update((items) => {
      const item = items[productId];
      if (!item) {
        return items;
      }

      if (item.quantity <= 1) {
        const { [productId]: _removed, ...rest } = items;
        return rest;
      }

      return {
        ...items,
        [productId]: {
          ...item,
          quantity: item.quantity - 1
        }
      };
    });
  }

  removeFromCart(productId: number): void {
    this.cartItemsByProductId.update((items) => {
      const { [productId]: _removed, ...rest } = items;
      return rest;
    });
  }

  quantityForProduct(productId: number): number {
    return this.cartItemsByProductId()[productId]?.quantity ?? 0;
  }

  clear(): void {
    this.cartItemsByProductId.set({});
  }
}
