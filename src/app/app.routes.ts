import { Routes } from '@angular/router';
import { AppShellComponent } from './layout/app-shell/app-shell.component';

export const routes: Routes = [
    {
        path: '',
        component: AppShellComponent,
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'users',
            },
            {
                path: 'users',
                loadChildren: () =>
                    import('./features/users/users.routes').then((m) => m.USERS_ROUTES),
            },
            {
                path: 'add-user',
                pathMatch: 'full',
                redirectTo: 'users/add',
            },
        ],
    },
    {
        path: '**',
        redirectTo: '',
    },
];
