import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent {
  readonly cartService = inject(CartService);

  decrease(productId: number): void {
    this.cartService.decreaseQuantity(productId);
  }

  increase(productId: number): void {
    const item = this.cartService.items().find((line) => line.product.id === productId);
    if (!item) {
      return;
    }
    this.cartService.addToCart(item.product);
  }

  remove(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
}
