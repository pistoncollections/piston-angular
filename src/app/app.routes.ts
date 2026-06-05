import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { CarPage } from './pages/car/car';

export const routes: Routes = [
    { path: 'modelo/:id', component: CarPage },
    { path: '**', component: HomePage, title: 'Piston Collections', }
];
