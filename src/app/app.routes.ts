import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { LoggedInPage } from './pages/logged-in-page/logged-in-page';
import { authorizedGuard } from './guard/authorized-guard';

export const routes: Routes = [
    {
        path: '',
        component: HomePage,
        title: 'Neofi'
    },
    {
        path: 'logged-in',
        component: LoggedInPage,
        title: 'Neofi - Logged In',
        canActivate: [authorizedGuard]
    }
];
