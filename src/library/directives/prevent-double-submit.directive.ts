import {
  booleanAttribute,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: 'form[appPreventDoubleSubmit]',
  standalone: true,
})
export class PreventDoubleSubmitDirective {
  private readonly element = inject(ElementRef<HTMLFormElement>);
  private readonly renderer = inject(Renderer2);

  public appSubmitPending = input(false, {
    transform: booleanAttribute,
  });

  constructor() {
    const unlisten = this.renderer.listen(
      this.element.nativeElement,
      'submit',
      (event: Event) => {
        if (this.appSubmitPending()) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      },
      { capture: true },
    );

    inject(DestroyRef).onDestroy(unlisten);
  }
}
