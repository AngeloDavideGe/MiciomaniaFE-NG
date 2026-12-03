import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { ToggleProps, ToggleStyles } from '../../interfaces/toggle.interface';
import { SpinnerIndyComponent } from '../spinner/spinner-indy.component';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe as createSafeIcon } from '../../functions/icons.function';
import type { IconFunction, IconOptions } from '../../functions/icons.function';
import { DATA_ICONS } from '../../icons/data-icons.constant';
import { ACTION_ICONS } from '../../icons/actions-icons.constant';

@Component({
  selector: 'app-toggle-indy',
  standalone: true,
  imports: [SpinnerIndyComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toggle-indy.component.html',
  styleUrl: './toggle-indy.component.scss',
})
export class ToggleIndyComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly safeIcons = new Map<
    IconFunction,
    Map<string, SafeHtml>
  >();

  public readonly iconX = ACTION_ICONS.x;
  public currentButton = signal<string>('');

  public titolo = input<string>('');
  public titoloVisible = input<boolean>(false);
  public imgIcona = input<string>('');
  public dimToggleIcona = input<string>('2.5rem');
  public icona = input<IconFunction>(DATA_ICONS.list);
  public iconaOptions = input<IconOptions>({});
  public toggleMenus = input<ToggleProps[]>([]);
  public toggleStyles = input<ToggleStyles>({});
  public tipo = input<'single' | 'multiple' | 'content'>('multiple');
  public caricamento = input<boolean>(false);

  public menuOpen = model<string>('');
  public aperturaMenu = output<boolean>();

  public getIconSafe(
    iconFunction: IconFunction,
    options?: IconOptions,
  ): SafeHtml {
    const optionsKey = JSON.stringify(options ?? {});
    let iconsByOptions = this.safeIcons.get(iconFunction);

    if (!iconsByOptions) {
      iconsByOptions = new Map<string, SafeHtml>();
      this.safeIcons.set(iconFunction, iconsByOptions);
    }

    let icon = iconsByOptions.get(optionsKey);

    if (!icon) {
      icon = createSafeIcon(iconFunction, options, this.sanitizer);
      iconsByOptions.set(optionsKey, icon);
    }

    return icon;
  }

  public styles = computed<ToggleStyles>(() => ({
    top: '3.5rem',
    width: '15rem',
    position: 'fixed',
    right: 0,
    ...this.toggleStyles(),
  }));

  public toggleMenu(): void {
    this.menuOpen.update((x: string) =>
      x == this.titolo() ? '' : this.titolo(),
    );
    this.aperturaMenu.emit(this.menuOpen() == this.titolo());
  }

  public cambiaDropdown(drop: string): void {
    this.currentButton.update((x: string) => (x === drop ? '' : drop));
  }
}
