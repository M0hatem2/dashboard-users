import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { User } from '../../../../shared/models/user.model';

@Component({
    selector: 'app-user-details',
    imports: [RouterLink],
    templateUrl: './user-details.component.html',
    styleUrl: './user-details.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetailsComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly usersService = inject(UsersService);
    private readonly loadedUser = signal<User | null>(null);
    readonly isLoading = signal(false);
    readonly loadError = signal<string | null>(null);

    readonly userId = computed(() => Number(this.route.snapshot.paramMap.get('id')));
    readonly user = computed(() => this.loadedUser() ?? this.usersService.findById(this.userId()));

    buildMailto(email: string): string | null {
        const normalizedEmail = email.trim();
        return normalizedEmail.includes('@') ? `mailto:${normalizedEmail}` : null;
    }

    buildTel(phone: string): string | null {
        const phoneWithoutExtension = phone.split(/(?:ext\.?|x)/i)[0] ?? phone;
        const normalizedPhone = phoneWithoutExtension.replace(/[^\d+]/g, '');
        return normalizedPhone.length > 0 ? `tel:${normalizedPhone}` : null;
    }

    ngOnInit(): void {
        const id = this.userId();
        const cachedUser = this.usersService.findById(id);

        if (cachedUser) {
            this.loadedUser.set(cachedUser);
            return;
        }

        this.isLoading.set(true);
        this.loadError.set(null);

        this.usersService.getUserById(id).subscribe((user) => {
            this.loadedUser.set(user);
            this.isLoading.set(false);
            if (!user) {
                this.loadError.set('User not found.');
            }
        });
    }
}
