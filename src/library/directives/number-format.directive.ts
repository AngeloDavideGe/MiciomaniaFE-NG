import {
  Directive,
  ElementRef,
  forwardRef,
  HostListener,
  input,
  Renderer2,
  inject,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

@Directive({
  selector: 'input[appNumberFormat]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberFormatDirective),
      multi: true,
    },
  ],
})
export class NumberFormatDirective implements ControlValueAccessor {
  private readonly element = inject(ElementRef<HTMLInputElement>);
  private readonly renderer = inject(Renderer2);

  public appNumberMaxFractionDigits = input<number>(2);

  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  public writeValue(value: unknown): void {
    const displayValue =
      typeof value === 'number' && Number.isFinite(value)
        ? this.format(value, true)
        : '';

    this.renderer.setProperty(this.element.nativeElement, 'value', displayValue);
  }

  public registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(this.element.nativeElement, 'disabled', isDisabled);
  }

  @HostListener('focus')
  public onFocus(): void {
    const value = this.parse(this.element.nativeElement.value);
    if (value !== null) {
      this.renderer.setProperty(
        this.element.nativeElement,
        'value',
        this.format(value, false),
      );
    }
  }

  @HostListener('input')
  public onInput(): void {
    this.onChange(this.parse(this.element.nativeElement.value));
  }

  @HostListener('blur')
  public onBlur(): void {
    const value = this.parse(this.element.nativeElement.value);

    if (value === null) {
      this.renderer.setProperty(this.element.nativeElement, 'value', '');
      this.onChange(null);
    } else {
      const formattedValue = this.format(value, true);
      this.renderer.setProperty(
        this.element.nativeElement,
        'value',
        formattedValue,
      );
      this.onChange(this.parse(formattedValue));
    }

    this.onTouched();
  }

  private parse(value: string): number | null {
    const normalized = value.trim().replace(/\./g, '').replace(',', '.');
    if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(normalized)) {
      return null;
    }

    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  private format(value: number, useGrouping: boolean): string {
    return new Intl.NumberFormat('it-IT', {
      maximumFractionDigits: this.maximumFractionDigits(),
      useGrouping,
    }).format(value);
  }

  private maximumFractionDigits(): number {
    const value = this.appNumberMaxFractionDigits();
    return Number.isFinite(value)
      ? Math.min(20, Math.max(0, Math.trunc(value)))
      : 2;
  }
}
