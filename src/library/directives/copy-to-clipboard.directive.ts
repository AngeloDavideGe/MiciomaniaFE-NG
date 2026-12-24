import { Directive, HostListener, input, output } from '@angular/core';

@Directive({
  selector: '[appCopyToClipboard]',
  standalone: true,
})
export class CopyToClipboardDirective {
  public appCopyToClipboard = input.required<string>();
  public copied = output<void>();
  public copyError = output<unknown>();

  @HostListener('click')
  public async copy(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      this.copyError.emit(new Error('Clipboard API is unavailable.'));
      return;
    }

    try {
      await navigator.clipboard.writeText(this.appCopyToClipboard());
      this.copied.emit();
    } catch (error: unknown) {
      this.copyError.emit(error);
    }
  }
}
