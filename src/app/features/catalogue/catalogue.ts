import { Component } from '@angular/core';
import { Search } from './components/search/search';
import { Filter } from './components/filter/filter';

@Component({
  imports: [Search, Filter],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {}
