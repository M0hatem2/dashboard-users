import { inject, Injectable, signal } from '@angular/core';
import { catchError, finalize, Observable, of, take, timeout } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { NewUser, Root, User } from '../../../shared/models/user.model';

@Injectable({
    providedIn: 'root',
})
export class UsersService {
    private readonly apiService = inject(ApiService);
    private readonly usersSignal = signal<User[]>([]);
    private readonly loadingSignal = signal(false);
    private readonly loadErrorSignal = signal<string | null>(null);

    loadUsers(): void {
        this.loadingSignal.set(true);
        this.loadErrorSignal.set(null);

        this.apiService
            .get<Root>('users')
            .pipe(
                timeout(4000),
                take(1),
                catchError((error) => {
                    this.loadErrorSignal.set('Failed to load users ');
                    return of([] as Root);
                }),
                finalize(() => this.loadingSignal.set(false)),
            )
            .subscribe((users) => {
                this.usersSignal.set(users);
            });
    }

    isLoading(): boolean {
        return this.loadingSignal();
    }

    loadError(): string | null {
        return this.loadErrorSignal();
    }

    list(): User[] {
        return this.usersSignal();
    }

    search(term: string): User[] {
        const normalizedTerm = term.trim().toLowerCase();
        if (!normalizedTerm) {
            return this.list();
        }

        return this.usersSignal().filter((user) => {
            return (
                user.name.toLowerCase().includes(normalizedTerm) ||
                user.email.toLowerCase().includes(normalizedTerm) ||
                user.username.toLowerCase().includes(normalizedTerm) ||
                user.company.name.toLowerCase().includes(normalizedTerm)
            );
        });
    }

    findById(id: number): User | undefined {
        return this.usersSignal().find((user) => user.id === id);
    }

    getUserById(id: number): Observable<User | null> {
        return this.apiService.get<User>(`users/${id}`).pipe(
            timeout(4000),
            take(1),
            catchError(() => of(null)),
        );
    }

    add(payload: NewUser): User {
        const users = this.usersSignal();
        const nextId = users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1;

        const newUser: User = {
            id: nextId,
            ...payload,
        };

        this.usersSignal.update((current) => [...current, newUser]);
        return newUser;
    }
}
