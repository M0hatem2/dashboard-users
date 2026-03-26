import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { NewUser, User } from '../../../../shared/models/user.model';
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
    readonly currentPage = signal(1);
    readonly pageSize = signal(5);
    readonly pageSizeOptions = [5, 10, 20];
    readonly isAddUserModalOpen = signal(false);
    readonly isExporting = signal(false);
    readonly successMessage = signal<string | null>(null);
    readonly exportError = signal<string | null>(null);
    readonly isLoading = computed(() => this.usersService.isLoading());
    readonly loadError = computed(() => this.usersService.loadError());
    readonly users = computed(() => this.usersService.search(this.searchTerm()));
    readonly canExport = computed(
        () => this.users().length > 0 && !this.isLoading() && !this.isExporting(),
    );
    readonly totalUsers = computed(() => this.users().length);
    readonly totalPages = computed(() => Math.max(1, Math.ceil(this.totalUsers() / this.pageSize())));
    readonly pagedUsers = computed(() => {
        const size = this.pageSize();
        const start = (this.currentPage() - 1) * size;
        return this.users().slice(start, start + size);
    });
    readonly pageStart = computed(() =>
        this.totalUsers() === 0 ? 0 : (this.currentPage() - 1) * this.pageSize() + 1,
    );
    readonly pageEnd = computed(() => Math.min(this.currentPage() * this.pageSize(), this.totalUsers()));
    readonly canGoPrevious = computed(() => this.currentPage() > 1);
    readonly canGoNext = computed(() => this.currentPage() < this.totalPages());

    private readonly clampCurrentPageEffect = effect(() => {
        const maxPage = this.totalPages();
        if (this.currentPage() > maxPage) {
            this.currentPage.set(maxPage);
        }
    });

    ngOnInit(): void {
        this.usersService.loadUsers();
    }

    onSearch(term: string): void {
        this.searchTerm.set(term);
        this.currentPage.set(1);
    }

    onPageSizeChange(event: Event): void {
        const selectedSize = Number((event.target as HTMLSelectElement | null)?.value);
        if (!this.pageSizeOptions.includes(selectedSize)) {
            return;
        }

        this.pageSize.set(selectedSize);
        this.currentPage.set(1);
    }

    goToPreviousPage(): void {
        if (!this.canGoPrevious()) {
            return;
        }

        this.currentPage.update((page) => page - 1);
    }

    goToNextPage(): void {
        if (!this.canGoNext()) {
            return;
        }

        this.currentPage.update((page) => page + 1);
    }

    async exportUsersToExcel(): Promise<void> {
        if (!this.canExport()) {
            return;
        }

        this.isExporting.set(true);
        this.exportError.set(null);

        try {
            const XLSX = await import('xlsx');
            const rows = this.users().map((user) => this.mapUserToExportRow(user));
            const worksheet = XLSX.utils.json_to_sheet(rows);
            const workbook = XLSX.utils.book_new();

            XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
            XLSX.writeFile(workbook, this.buildExportFileName());
            this.showTemporarySuccessMessage('Users exported to Excel successfully.');
        } catch {
            this.exportError.set('Could not export users right now. Please try again.');
        } finally {
            this.isExporting.set(false);
        }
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
        this.showTemporarySuccessMessage('User has been added successfully.');
    }

    private mapUserToExportRow(user: User): Record<string, string | number> {
        return {
            ID: user.id,
            Name: user.name,
            Username: user.username,
            Email: user.email,
            Phone: user.phone,
            Website: user.website,
            Company: user.company.name,
            City: user.address.city,
            Street: `${user.address.street}, ${user.address.suite}`,
            Zipcode: user.address.zipcode,
        };
    }

    private buildExportFileName(): string {
        const now = new Date();
        const date = now.toISOString().slice(0, 10);
        const time = now.toTimeString().slice(0, 8).replaceAll(':', '-');

        return `users-${date}-${time}.xlsx`;
    }

    private showTemporarySuccessMessage(message: string): void {
        this.successMessage.set(message);

        setTimeout(() => {
            this.successMessage.set(null);
        }, 3000);
    }
}
