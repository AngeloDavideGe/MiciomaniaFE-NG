import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  model,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe, IconFunction } from '../../functions/icons.function';
import { NAVIGATION_ICONS } from '../../icons/navigation-icons.constant';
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

  public readonly chevronLeftIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.chevronLeft,
    { stroke: 'currentColor', size: '1.2rem' },
    this.sanitizer,
  );
  public readonly chevronRightIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.chevronRight,
    { stroke: 'currentColor', size: '1.2rem' },
    this.sanitizer,
  );

  public titolo = input.required<string>();
  public elementi = input.required<ISidebarItem[]>();
  public width = input<string>('auto');
  public side = input<'right' | 'left'>('left');

  public collapsed = model<boolean>(false);
  public selezionato = model<string>();

  public getIconSafe(iconFunction: IconFunction): SafeHtml {
    return getIconSafe(iconFunction, undefined, this.sanitizer);
  }
}
