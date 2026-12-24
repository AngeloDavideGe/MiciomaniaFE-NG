import {
  afterNextRender,
  Directive,
  ElementRef,
  effect,
  inject,
  input,
  Injector,
} from '@angular/core';

@Directive({
  selector: '[appScrollIntoView]',
  standalone: true,
})
export class ScrollIntoViewDirective {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly injector = inject(Injector);

  public appScrollIntoView = input(false);
  public appScrollIntoViewBehavior = input<ScrollBehavior>('smooth');
  public appScrollIntoViewBlock = input<ScrollLogicalPosition>('nearest');
  public appScrollIntoViewInline = input<ScrollLogicalPosition>('nearest');

  constructor() {
    effect(
      () => {
        if (!this.appScrollIntoView()) {
          return;
        }

        afterNextRender(
          () => {
            if (!this.appScrollIntoView()) {
              return;
            }

            this.element.nativeElement.scrollIntoView({
              behavior: this.appScrollIntoViewBehavior(),
              block: this.appScrollIntoViewBlock(),
              inline: this.appScrollIntoViewInline(),
            });
          },
          { injector: this.injector },
        );
      },
      { injector: this.injector },
    );
  }
}
