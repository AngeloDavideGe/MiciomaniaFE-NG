import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
  standalone: true,
})
export class AutofocusDirective {
  private readonly element = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() =>
      this.element.nativeElement.focus({ preventScroll: true }),
    );
  }
}
