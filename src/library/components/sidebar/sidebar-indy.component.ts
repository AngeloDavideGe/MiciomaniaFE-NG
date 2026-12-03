import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  model,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe as createSafeIcon } from '../../functions/icons.function';
import type { IconFunction } from '../../functions/icons.function';
import { ISidebarItem } from '../../interfaces/navbar.interface';

@Component({
  selector: 'app-sidebar-indy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar-indy.component.html',
  styleUrl: './sidebar-indy.component.scss',
})
export class SidebarIndyComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly safeIcons = new Map<IconFunction, SafeHtml>();

  public titolo = input.required<string>();
  public elementi = input.required<ISidebarItem[]>();
  public width = input<string>('auto');

  public selezionato = model<string>();

  public getIconSafe(iconFunction: IconFunction): SafeHtml {
    let icon = this.safeIcons.get(iconFunction);

    if (!icon) {
      icon = createSafeIcon(iconFunction, undefined, this.sanitizer);
      this.safeIcons.set(iconFunction, icon);
    }

    return icon;
  }
}
