import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { NewUser } from '../../../../shared/models/user.model';
import { SearchInputComponent } from '../../../../shared/components/search-input/search-input.component';
import { AddUserModalComponent } from '../../components/add-user-modal/add-user-modal.component';
import { UsersTableComponent } from '../../components/users-table/users-table.component';
import { UsersService } from '../../services/users.service';

@Component({
    selector: 'app-users-list',
    imports: [SearchInputComponent, UsersTableComponent, AddUserModalComponent],
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersListComponent implements OnInit {
    private readonly usersService = inject(UsersService);

    readonly searchTerm = signal('');
    readonly isAddUserModalOpen = signal(false);
    readonly successMessage = signal<string | null>(null);
    readonly isLoading = computed(() => this.usersService.isLoading());
    readonly loadError = computed(() => this.usersService.loadError());
    readonly users = computed(() => this.usersService.search(this.searchTerm()));

    ngOnInit(): void {
        this.usersService.loadUsers();
    }

    onSearch(term: string): void {
        this.searchTerm.set(term);
    }

    openAddUserModal(): void {
        this.isAddUserModalOpen.set(true);
    }

    closeAddUserModal(): void {
        this.isAddUserModalOpen.set(false);
    }

    onCreateUser(payload: NewUser): void {
        this.usersService.add(payload);
        this.closeAddUserModal();
        this.successMessage.set('User has been added successfully.');

        setTimeout(() => {
            this.successMessage.set(null);
        }, 3000);
    }
}
