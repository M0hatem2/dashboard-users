import {
    ChangeDetectionStrategy,
    Component,
    effect,
    inject,
    input,
    output,
    signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewUser } from '../../../../shared/models/user.model';

@Component({
    selector: 'app-user-form',
    imports: [ReactiveFormsModule],
    templateUrl: './user-form.component.html',
    styleUrl: './user-form.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserFormComponent {
    readonly initialUser = input<NewUser | null>(null);
    readonly submitUser = output<NewUser>();

    private readonly formBuilder = inject(FormBuilder);

    readonly form = this.formBuilder.nonNullable.group({
        name: ['', [Validators.required, Validators.minLength(2)]],
        username: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required]],
        website: ['', [Validators.required]],
        street: ['', [Validators.required]],
        suite: ['', [Validators.required]],
        city: ['', [Validators.required]],
        zipcode: ['', [Validators.required]],
        lat: ['', [Validators.required]],
        lng: ['', [Validators.required]],
        companyName: ['', [Validators.required]],
        catchPhrase: ['', [Validators.required]],
        bs: ['', [Validators.required]],
    });

    readonly controls = this.form.controls;
    readonly isSubmitting = signal(false);
    readonly submitSuccessMessage = signal<string | null>(null);

    constructor() {
        effect(() => {
            const user = this.initialUser();
            if (user) {
                this.form.patchValue({
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    phone: user.phone,
                    website: user.website,
                    street: user.address.street,
                    suite: user.address.suite,
                    city: user.address.city,
                    zipcode: user.address.zipcode,
                    lat: user.address.geo.lat,
                    lng: user.address.geo.lng,
                    companyName: user.company.name,
                    catchPhrase: user.company.catchPhrase,
                    bs: user.company.bs,
                });
            }
        });
    }

    onSubmit(): void {
        if (this.isSubmitting()) {
            return;
        }

        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting.set(true);
        this.submitSuccessMessage.set(null);

        const value = this.form.getRawValue();
        const payload: NewUser = {
            name: value.name,
            username: value.username,
            email: value.email,
            phone: value.phone,
            website: value.website,
            address: {
                street: value.street,
                suite: value.suite,
                city: value.city,
                zipcode: value.zipcode,
                geo: {
                    lat: value.lat,
                    lng: value.lng,
                },
            },
            company: {
                name: value.companyName,
                catchPhrase: value.catchPhrase,
                bs: value.bs,
            },
        };

        setTimeout(() => {
            this.submitUser.emit(payload);
            this.isSubmitting.set(false);
            this.submitSuccessMessage.set('User has been added successfully.');

            setTimeout(() => {
                this.submitSuccessMessage.set(null);
            }, 3000);
        }, 800);
    }

    isControlInvalid(controlName: keyof typeof this.form.controls): boolean {
        const control = this.form.controls[controlName];
        return control.invalid && (control.touched || control.dirty);
    }

    getControlError(controlName: keyof typeof this.form.controls): string {
        const control = this.form.controls[controlName];

        if (control.hasError('required')) {
            return 'This field is required.';
        }

        if (control.hasError('email')) {
            return 'Enter a valid email address.';
        }

        if (control.hasError('minlength')) {
            return 'Must be at least 2 characters.';
        }

        return 'Invalid value.';
    }
}
