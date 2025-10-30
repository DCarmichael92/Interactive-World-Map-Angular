import { Routes } from '@angular/router';
import { AppComponent } from './app';
import { World } from './world/world';


export const routes: Routes = [
    { path: '', redirectTo: '/map', pathMatch: 'full' },

    { path: 'map', component: World },
];
