import { Component,Renderer2, OnInit  } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent  {
 //implements OnInit 
// isDark = false;

//   constructor(private renderer: Renderer2) {}

//   ngOnInit(): void {
//     // Set default theme
//     this.renderer.setAttribute(document.body, 'class', 'light-theme');
//   }

//   toggleTheme(): void {
//     this.isDark = !this.isDark;
//     const themeClass = this.isDark ? 'dark-theme' : 'light-theme';
//     this.renderer.setAttribute(document.body, 'class', themeClass);
//   }

}
