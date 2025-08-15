import { Component, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'finalproject_Ruturaj';


  isDark = false;
  constructor(private renderer: Renderer2) { }

  toggleTheme() {
    this.isDark = !this.isDark;
    const themeClass = this.isDark ? 'dark-theme' : 'light-theme';
    this.renderer.setAttribute(document.body, 'class', themeClass);
  }

}
