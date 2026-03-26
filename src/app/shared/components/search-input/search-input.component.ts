import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
    selector: 'app-search-input',
    templateUrl: './search-input.component.html',
    styleUrl: './search-input.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchInputComponent {
    readonly valueChange = output<string>();

    onInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.valueChange.emit(value.trim());
    }
}
