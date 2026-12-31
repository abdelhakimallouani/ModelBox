
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class SearchComponent {

  searchTerm = input<string>('');

  searchChange = output<string>();

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;

    this.searchChange.emit(inputElement.value);
  }
}
