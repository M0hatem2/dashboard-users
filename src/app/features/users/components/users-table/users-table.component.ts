import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../../../shared/models/user.model';

@Component({
    selector: 'app-users-table',
    imports: [RouterLink],
    templateUrl: './users-table.component.html',
    styleUrl: './users-table.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTableComponent {
    readonly users = input<User[]>([]);
    readonly searchTerm = input('');
    readonly isLoading = input(false);

    buildMailto(email: string): string | null {
        const normalizedEmail = email.trim();
        return normalizedEmail.includes('@') ? `mailto:${normalizedEmail}` : null;
    }

    buildTel(phone: string): string | null {
        const phoneWithoutExtension = phone.split(/(?:ext\.?|x)/i)[0] ?? phone;
        const normalizedPhone = phoneWithoutExtension.replace(/[^\d+]/g, '');
        return normalizedPhone.length > 0 ? `tel:${normalizedPhone}` : null;
    }
}
