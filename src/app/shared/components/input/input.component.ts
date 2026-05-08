import {
  Component,
  Input,
  forwardRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-4">
      @if (label) {
        <label class="block text-sm font-semibold text-gray-700 mb-2">
          {{ label }}
        </label>
      }

      <input
        [type]="type"
        [placeholder]="placeholder"
        [value]="value"
        (input)="onInput($event)"
        (blur)="onTouched()"
        [class]="inputClass"
      />

      @if (error) {
        <p class="mt-1 text-sm text-red-500">{{ error }}</p>
      }
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {

  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() label = '';
  @Input() error = '';

  value = '';

  onChange = (value: string) => {};
  onTouched = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInput(event: any) {
    const value = event.target.value;
    this.value = value;
    this.onChange(value);
  }

  get inputClass(): string {
    const base = 'w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none';
    const state = this.error 
      ? 'border-red-300 focus:border-red-500 bg-red-50' 
      : 'border-emerald-200 focus:border-emerald-500 bg-white/50';
    return `${base} ${state}`;
  }
}