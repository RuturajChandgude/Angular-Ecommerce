
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CartService, CartItem,Order } from '../cart.service';
import { DialogComponent } from '../dialog/dialog.component';
@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  latestOrder: CartItem[] = [];

  latestOrderId: number | undefined;

  constructor(private cartService: CartService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.cartService.getOrders().subscribe((orders) => {
      const lastOrder = orders[orders.length - 1];
      this.latestOrder = lastOrder.products;

      

    });
  }

  getTotalAmount(): number {
    return this.latestOrder.reduce((total, item) => total + item.price * item.quantity, 0);
  }
  




  


  payNow(): void {
    // this.dialog.open(PaymentDialog, {
    //   data: {
    //     total: this.getTotalAmount()
    //   }
    // });
    this.dialog.open(DialogComponent)
  }
}
