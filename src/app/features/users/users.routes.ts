import { Routes } from '@angular/router';
 import { UserDetailsComponent } from './pages/user-details/user-details.component';
import { UsersListComponent } from './pages/users-list/users-list.component';

export const USERS_ROUTES: Routes = [
    {
        path: '',
        component: UsersListComponent,
    },
    
    {
        path: ':id',
        component: UserDetailsComponent,
    },
];
