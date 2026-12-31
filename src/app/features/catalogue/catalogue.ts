import { Component, computed, inject, model, OnInit, signal } from '@angular/core';

import { Model } from '../../models/model.interface';
import { Provider } from '../../models/provider.interface';

import { ModelService } from '../../core/services/model.service';
import { ProviderService } from '../../core/services/provider.service';

import { ModelCardComponent } from '../../shared/components/model-card/model-card';
import { FilterComponent } from './components/filter/filter';
import { SearchComponent } from './components/search/search';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ModelCardComponent, FilterComponent, SearchComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class CatalogueComponent implements OnInit {

  private modelService = inject(ModelService);
  private providerService = inject(ProviderService);

  models = signal<Model[]>([]);
  providers = signal<Provider[]>([]);

  selectedProvider = signal<string>('all');

  searchTerm = signal<string>('');

  isLoading = signal<boolean>(false);

  errorMessage = signal<string>('');


  filteredModels = computed(() => {

    const allModels = this.models();

    const selected = this.selectedProvider();

    const search = this.searchTerm().trim().toLowerCase();

    return allModels.filter(model => {

      const matchesProvider = selected === 'all' || model.provider === selected;

      const matchesSearch = search === '' || model.name.toLowerCase().includes(search) || model.provider.toLowerCase().includes(search);

      return matchesProvider && matchesSearch;
    });
  });

  ngOnInit(): void {
    this.loadModels();
    this.loadProviders();

  }

  loadModels(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.modelService.getModels().subscribe({

      next: (data: Model[]) => {
        this.models.set(data);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Erreur lors du chargement des modèles :', error);

        this.errorMessage.set('Impossible de charger les modèles. Veuillez réessayer.');
        this.isLoading.set(false);
      }

    });
  }

  loadProviders(): void {
    this.providerService.getProviders().subscribe({
      next: (data) => {
        this.providers.set(data);
      },
      error: (error) => {
        console.error('Erreur chargement fournisseurs :', error);
      }
    });
  }
  onProviderChange(providerName: string): void {
    this.selectedProvider.set(providerName);
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
  }
}
