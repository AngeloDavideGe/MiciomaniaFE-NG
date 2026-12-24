import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  output,
} from '@angular/core';

@Directive({
  selector: '[appFileDrop]',
  standalone: true,
})
export class FileDropDirective {
  private readonly element = inject(ElementRef<HTMLElement>);

  @HostBinding('class.file-drop-active')
  public isDragActive = false;

  public filesDropped = output<File[]>();

  @HostListener('dragover', ['$event'])
  public onDragOver(event: DragEvent): void {
    if (!Array.from(event.dataTransfer?.types || []).includes('Files')) {
      return;
    }

    event.preventDefault();
    this.isDragActive = true;
  }

  @HostListener('dragleave', ['$event'])
  public onDragLeave(event: DragEvent): void {
    const nextTarget = event.relatedTarget;
    if (
      !(nextTarget instanceof Node) ||
      !this.element.nativeElement.contains(nextTarget)
    ) {
      this.isDragActive = false;
    }
  }

  @HostListener('drop', ['$event'])
  public onDrop(event: DragEvent): void {
    this.isDragActive = false;

    const files = Array.from(event.dataTransfer?.files || []);
    if (files.length === 0) {
      return;
    }

    event.preventDefault();
    this.filesDropped.emit(files);
  }
}
