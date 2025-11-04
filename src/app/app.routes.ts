import { Routes } from '@angular/router';
import { CoreLayoutComponent } from './core/core-layout/core-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: CoreLayoutComponent,
    children: [

    ],
  },
];
