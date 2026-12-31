import { Routes } from '@angular/router';

import { CatalogueComponent } from './features/catalogue/catalogue';
import { ModelDetailsComponent } from './features/model-details/model-details';
import { ComparatorComponent } from './features/comparator/comparator';

export const routes: Routes = [
    {
        path: '',
        component: CatalogueComponent
    },
    {
        path: 'models/:id',
        component: ModelDetailsComponent
    },
    {
        path: 'comparator',
        component: ComparatorComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
