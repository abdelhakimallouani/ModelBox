import { Component, inject, OnInit } from '@angular/core';

import { Model } from '../../models/model.interface';
import { ModelService } from '../../core/services/model.service';
import { ModelCardComponent } from '../../shared/components/model-card/model-card';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ModelCardComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class CatalogueComponent implements OnInit {

  private modelService = inject(ModelService);

  models: Model[] = [];

  isLoading = true;

  errorMessage = '';

  ngOnInit(): void {
    this.loadModels();
  }

  loadModels(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.modelService.getModels().subscribe({

      next: (data: Model[]) => {
        this.models = data;
        this.isLoading = false;
      },

      error: (error) => {
        console.error('Erreur lors du chargement des modèles :', error);

        this.errorMessage = 'Impossible de charger les modèles. Veuillez réessayer.';
        this.isLoading = false;
      }

    });
  }
}
