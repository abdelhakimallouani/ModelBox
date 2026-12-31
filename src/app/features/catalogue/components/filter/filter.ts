import { Component, input, output } from '@angular/core';
import { Provider } from '../../../../models/provider.interface';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [],
  templateUrl: './filter.html',
  styleUrl: './filter.css'
})
export class FilterComponent {

  providers = input.required<Provider[]>();

  selectedProvider = input.required<string>();

  providerChange = output<string>();

  onProviderChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.providerChange.emit(select.value);
  }
}
