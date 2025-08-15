// 

import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Router } from '@angular/router';
import { Product } from '../cart.service';
@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.css']
})
// export class ProductlistComponent {
//   products = [
//     {
//       id: 1,
//       name: "T-shirt",
//       price: 599,
//       imageUrl: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR1rOoHaYPlldOcYLqgwZxdFokKLxpsL5odaTGdLPFh6zzFVH0fSqP4y_CoszPt5xsii_MirukXFMjmwukDT-Z7gEBzzBayUHA3zQoEAzM",
//       offer: "20% OFF"
//     },
//     {
//       id: 2,
//       name: "Jeans",
//       price: 999,
//       imageUrl: "https://americanmadness.co.uk/cdn/shop/files/1744898562946_edited_a1be1ed1_f9a5_4bb1_8b93_55006cdf127e_823x.webp?v=1744898883",
//       offer: "10% OFF"
//     },
//     {
//       id: 3,
//       name: "Hoodie",
//       price: 799,
//       imageUrl: "https://nobero.com/cdn/shop/files/olive.jpg?v=1727093459",
//       offer: "15% OFF"
//     },
//     {
//       id: 4,
//       name: "Jacket",
//       price: 1299,
//       imageUrl: "https://m.media-amazon.com/images/I/61ux7FZUs-L._SX679_.jpg",
//       offer: "25% OFF"
//     },
//     {
//       id: 5,
//       name: "Shirts",
//       price: 699,
//       imageUrl: "https://m.media-amazon.com/images/I/816aSLXM-1L._SY879_.jpg",
//       offer: "18% OFF"
//     },
//     {
//       id: 6,
//       name: "Shorts",
//       price: 499,
//       imageUrl: "https://imagescdn.pantaloons.com/img/app/product/1/1018836-13894415.jpg?auto=format&w=450",
//       offer: "30% OFF"
//     }
//   ];

//   constructor(private cartService: CartService, private router: Router) {}

//   // addToCart(product: any): void {
//   //   const productWithPrice = { ...product, quantity: 1 };
//   //   this.cartService.addToCart(productWithPrice).subscribe(() => {
//   //     this.router.navigate(['/purchase']);
//   //   });
//   // }

// exploreNow(): void {
//     this.router.navigate(['/purchase']);
//   }

// }
export class ProductlistComponent implements OnInit {
  products: Product[] = [];

  filteredProducts: Product[] = [];
  searchTerm: string = '';

  constructor(private cartService: CartService, private router: Router) { }

  ngOnInit(): void {
    this.cartService.getProducts().subscribe(data => this.products = data);
    
  }

  // exploreNow(product: Product): void {
  //   const cartItem = { ...product, quantity: 1 };
  //   this.cartService.addToCart(cartItem).subscribe(() => {
  //     this.router.navigate(['/purchase']);
  //   });
  // }
  exploreNow(): void {
    this.router.navigate(['/purchase']);
  }

}
