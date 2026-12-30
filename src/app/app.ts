import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Catalogue } from './features/catalogue/catalogue';

@Component({
  // imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [Catalogue],
})
export class App {
  protected readonly title = signal('modelbox');
}
