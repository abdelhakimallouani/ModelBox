import { Routes } from '@angular/router';

import { CatalogueComponent } from './features/catalogue/catalogue';

export const routes: Routes = [
    {
        path: '',
        component: CatalogueComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
