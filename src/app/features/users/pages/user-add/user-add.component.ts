// import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
// import { Router } from '@angular/router';
// import { NewUser } from '../../../../shared/models/user.model';
// import { UserFormComponent } from '../../components/user-form/user-form.component';
// import { UsersService } from '../../services/users.service';

// @Component({
//     selector: 'app-user-add',
//     imports: [UserFormComponent],
//     templateUrl: './user-add.component.html',
//     styleUrl: './user-add.component.scss',
//     changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class UserAddComponent {
//     private readonly usersService = inject(UsersService);
//     private readonly router = inject(Router);

//     onCreate(user: NewUser): void {
//         this.usersService.add(user);
//         void this.router.navigate(['/users']);
//     }
// }
