import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatalogueComponent } from './features/catalogue/catalogue';
import { NavbarComponent } from './shared/components/navbar/navbar';


@Component({
  imports: [RouterOutlet, NavbarComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  // imports: [CatalogueComponent],
})
export class App {
  protected readonly title = signal('modelbox');
}
