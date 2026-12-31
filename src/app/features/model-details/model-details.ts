import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { ModelService } from '../../core/services/model.service';
import { Model } from '../../models/model.interface';

@Component({
  selector: 'app-model-details',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './model-details.html',
  styleUrl: './model-details.css'
})
export class ModelDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private modelService = inject(ModelService);

  model = signal<Model | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage.set('Identifiant du modèle introuvable.');
      this.isLoading.set(false);
      return;
    }

    this.modelService.getModelById(id).subscribe({
      next: (data) => {
        this.model.set(data);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement modèle :', error);
        this.errorMessage.set('Impossible de trouver ce modèle.');
        this.isLoading.set(false);
      }
    });
  }
}