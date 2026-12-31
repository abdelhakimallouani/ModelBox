import { Component, computed, inject, model, OnInit, signal } from '@angular/core';

import { Model } from '../../models/model.interface';
import { Provider } from '../../models/provider.interface';

import { ModelService } from '../../core/services/model.service';
import { ProviderService } from '../../core/services/provider.service';

import { ModelCardComponent } from '../../shared/components/model-card/model-card';
import { FilterComponent } from './components/filter/filter';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ModelCardComponent, FilterComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class CatalogueComponent implements OnInit {

  private modelService = inject(ModelService);
  private providerService = inject(ProviderService);

  models = signal<Model[]>([]);
  providers = signal<Provider[]>([]);

  selectedProvider = signal<string>('all');

  isLoading = signal<boolean>(false);

  errorMessage = signal<string>('');

  filteredModels = computed(() => {
    const selected = this.selectedProvider();
    if (selected === 'all') {
      return this.models();
    }
    return this.models().filter(
      model => model.provider === selected
    );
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
}
