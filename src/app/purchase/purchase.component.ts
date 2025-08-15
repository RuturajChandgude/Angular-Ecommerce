// import { Component, OnInit } from '@angular/core';
// import { CartService } from '../cart.service';
// import { Router } from '@angular/router';
 
// @Component({
//   selector: 'app-purchase',
//   templateUrl: './purchase.component.html',
//   styleUrls: ['./purchase.component.css']
// })
// export class PurchaseComponent implements OnInit {
//   cartItems: any[] = [];
 
//   constructor(
//     private cartService: CartService,
//     private router: Router
//   ) {}
 
//   ngOnInit(): void {
//     this.loadCart();
//   }
 
//   loadCart() {
//     this.cartService.getCart().subscribe(data => {
//       this.cartItems = data;
//     });
//   }
 
//   increaseQty(item: any) {
//     item.quantity++;
// this.cartService.updateCart(item.id, item).subscribe(() => this.loadCart());
//   }
 
//   decreaseQty(item: any) {
//     if (item.quantity > 1) {
//       item.quantity--;
// this.cartService.updateCart(item.id, item).subscribe(() => this.loadCart());
//     }
//   }
 
//   removeItem(id: number) {
//     this.cartService.deleteCart(id).subscribe(() => this.loadCart());
//   }
 
//   getTotalAmount(): number {
//     return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   }
 
//   buyNow() {
//     this.cartService.placeOrder(this.cartItems).subscribe(() => {
//       this.router.navigate(['/orders']);
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-purchase',
  templateUrl: './purchase.component.html',
  styleUrls: ['./purchase.component.css']
})
// export class PurchaseComponent implements OnInit {
//   cartItems: CartItem[] = [];

//   constructor(private cartService: CartService, private router: Router) {}

//   ngOnInit(): void {
//     this.loadCart();
//   }

//   loadCart(): void {
//     this.cartService.getCart().subscribe({
//       next: (data) => this.cartItems = data,
//       error: (err) => console.error('Failed to load cart', err)
//     });
//   }

//   increaseQty(item: CartItem): void {
//     item.quantity++;
//     this.cartService.updateCart(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
//   }

//   decreaseQty(item: CartItem): void {
//     if (item.quantity > 1) {
//       item.quantity--;
//       this.cartService.updateCart(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
//     }
//   }

//   removeItem(id: number): void {
//     this.cartService.deleteCart(id).subscribe(() => this.loadCart());
//   }

//   getTotalAmount(): number {
//     return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   }

//   buyNow(): void {
//     this.cartService.placeOrder(this.cartItems).subscribe(() => {
//       this.router.navigate(['/orders']);
//     });
//   }
// }

// export class PurchaseComponent implements OnInit {
//   cartItems: CartItem[] = [];

//   constructor(private cartService: CartService, private router: Router) {}

//   ngOnInit(): void {
//     this.loadCart();
//   }

//   loadCart(): void {
//     this.cartService.getCart().subscribe(data => this.cartItems = data);
//   }

//   increaseQty(item: CartItem): void {
//     item.quantity++;
//     this.cartService.updateCart(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
//   }

//   decreaseQty(item: CartItem): void {
//     if (item.quantity > 1) {
//       item.quantity--;
//       this.cartService.updateCart(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
//     }
//   }

//   removeItem(id: number): void {
//     this.cartService.deleteCart(id).subscribe(() => this.loadCart());
//   }

//   getTotalAmount(): number {
//     return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   }

//   buyNow(): void {
//     this.cartService.placeOrder(this.cartItems).subscribe(() => {
//       this.router.navigate(['/orders']);
//     });
//   }
// }
export class PurchaseComponent implements OnInit {
  products: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartService.getAllProducts().subscribe(data => {
      // Initialize quantity to 0 for all products
      this.products = data.map(product => ({ ...product, quantity: 0 }));
    });
  }

  increaseQty(item: CartItem): void {
    item.quantity++;
  }

  decreaseQty(item: CartItem): void {
    if (item.quantity > 0) {
      item.quantity--;
    }
  }

  getTotalAmount(): number {
    return this.products.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  buyNow(): void {
    const selectedItems = this.products.filter(item => item.quantity > 0);
    this.cartService.placeOrder(selectedItems).subscribe(() => {
      this.router.navigate(['/orders']);
    });
  }
}

