

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ProductlistComponent } from './productlist/productlist.component';

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  offer?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: number;
  products: CartItem[];
  orderDate?: string;
}
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private productUrl = 'http://localhost:3000/carts'; // static cart products
  private cartUrl = 'http://localhost:3000/cart';     // user cart
  private ordersUrl = 'http://localhost:3000/orders'; // final orders

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productUrl);
  }
  getAllProducts(): Observable<Product[]> {
  return this.http.get<Product[]>('http://localhost:3000/carts');
}


  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.cartUrl);
  }

  addToCart(product: Product): Observable<CartItem> {
    const cartItem: CartItem = { ...product, quantity: 1 };
    return this.http.post<CartItem>(this.cartUrl, cartItem);
  }

  updateCart(id: number, data: Partial<CartItem>): Observable<CartItem> {
    return this.http.put<CartItem>(`${this.cartUrl}/${id}`, data);
  }

  deleteCart(id: number): Observable<void> {
    return this.http.delete<void>(`${this.cartUrl}/${id}`);
  }

  placeOrder(cartItems: CartItem[]): Observable<Order> {
    const order: Order = { products: cartItems };
    return this.http.post<Order>(this.ordersUrl, order);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.ordersUrl);
  }

  updateOrder(id: number, data: Partial<Order>): Observable<Order> {
    return this.http.put<Order>(`${this.ordersUrl}/${id}`, data);
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.ordersUrl}/${id}`);
  } 
}
