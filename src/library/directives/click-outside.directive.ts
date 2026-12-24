import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  output,
} from '@angular/core';

@Directive({
  selector: '[appClickOutside]',
  standalone: true,
})
export class ClickOutsideDirective {
  private readonly element = inject(ElementRef<HTMLElement>);

  public clickOutside = output<MouseEvent>();

  @HostListener('document:click', ['$event'])
  public onDocumentClick(event: MouseEvent): void {
    if (!event.composedPath().includes(this.element.nativeElement)) {
      this.clickOutside.emit(event);
    }
  }
}
