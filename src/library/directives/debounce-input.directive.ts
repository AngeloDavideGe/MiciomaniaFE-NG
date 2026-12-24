import {
  DestroyRef,
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
} from '@angular/core';

@Directive({
  selector: 'input[appDebounceInput], textarea[appDebounceInput]',
  standalone: true,
})
export class DebounceInputDirective {
  private readonly element = inject(
    ElementRef<HTMLInputElement | HTMLTextAreaElement>,
  );
  private timeoutId: ReturnType<typeof setTimeout> | undefined;

  public appDebounceInputDelay = input<number>(300);
  public debouncedValue = output<string>();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearTimeout());
  }

  @HostListener('input')
  public onInput(): void {
    this.clearTimeout();

    const configuredDelay = this.appDebounceInputDelay();
    const delay = Number.isFinite(configuredDelay)
      ? Math.max(0, Math.trunc(configuredDelay))
      : 300;

    this.timeoutId = setTimeout(() => {
      this.timeoutId = undefined;
      this.debouncedValue.emit(this.element.nativeElement.value);
    }, delay);
  }

  private clearTimeout(): void {
    if (this.timeoutId !== undefined) {
      globalThis.clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }
}
