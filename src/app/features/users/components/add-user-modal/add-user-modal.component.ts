import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NewUser } from '../../../../shared/models/user.model';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
    selector: 'app-add-user-modal',
    imports: [UserFormComponent],
    templateUrl: './add-user-modal.component.html',
    styleUrl: './add-user-modal.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddUserModalComponent {
    readonly isOpen = input(false);
    readonly closeRequested = output<void>();
    readonly userCreated = output<NewUser>();

    close(): void {
        this.closeRequested.emit();
    }

    onUserCreated(payload: NewUser): void {
        this.userCreated.emit(payload);
    }
}
