import { Component, input } from '@angular/core';
import { Model } from '../../../models/model.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-model-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css'
})
export class ModelCardComponent {

  model = input.required<Model>();

}
