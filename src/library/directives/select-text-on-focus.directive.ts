import {
  Directive,
  ElementRef,
  HostListener,
  inject,
} from '@angular/core';

@Directive({
  selector: 'input[appSelectTextOnFocus], textarea[appSelectTextOnFocus]',
  standalone: true,
})
export class SelectTextOnFocusDirective {
  private readonly element = inject(
    ElementRef<HTMLInputElement | HTMLTextAreaElement>,
  );

  @HostListener('focus')
  public onFocus(): void {
    const element = this.element.nativeElement;

    if (
      element instanceof HTMLInputElement &&
      !['text', 'search', 'tel', 'url', 'password'].includes(element.type)
    ) {
      return;
    }

    element.select();
  }
}
