import {
  afterNextRender,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: 'textarea[appTextareaAutosize]',
  standalone: true,
})
export class TextareaAutosizeDirective {
  private readonly element = inject(ElementRef<HTMLTextAreaElement>);
  private readonly renderer = inject(Renderer2);

  constructor() {
    afterNextRender(() => this.resize());
  }

  @HostListener('input')
  public onInput(): void {
    this.resize();
  }

  @HostListener('window:resize')
  public onWindowResize(): void {
    this.resize();
  }

  private resize(): void {
    const textarea = this.element.nativeElement;
    this.renderer.setStyle(textarea, 'height', 'auto');
    this.renderer.setStyle(textarea, 'height', `${textarea.scrollHeight}px`);
  }
}
