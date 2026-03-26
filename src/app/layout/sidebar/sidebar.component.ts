import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, PLATFORM_ID, inject, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent implements OnInit, OnDestroy {
    readonly isOpen = input(false);
    readonly closeRequested = output<void>();
    readonly isOnline = signal(true);

    private readonly platformId = inject(PLATFORM_ID);
    private readonly isBrowser = isPlatformBrowser(this.platformId);
    private readonly onOnline = (): void => this.isOnline.set(true);
    private readonly onOffline = (): void => this.isOnline.set(false);

    ngOnInit(): void {
        if (!this.isBrowser) {
            return;
        }

        this.isOnline.set(window.navigator.onLine);
        window.addEventListener('online', this.onOnline);
        window.addEventListener('offline', this.onOffline);
    }

    ngOnDestroy(): void {
        if (!this.isBrowser) {
            return;
        }

        window.removeEventListener('online', this.onOnline);
        window.removeEventListener('offline', this.onOffline);
    }

    onNavItemClick(): void {
        this.closeRequested.emit();
    }
}
