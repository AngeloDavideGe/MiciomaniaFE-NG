import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe as createSafeIcon } from '../../functions/icons.function';
import { iTab } from '../../interfaces/navbar.interface';

@Component({
  selector: 'app-tabs-indy',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tabs-indy.component.html',
  styleUrl: './tabs-indy.component.scss',
})
export class TabsIndyComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly safeIcons = new Map<NonNullable<iTab['icona']>, SafeHtml>();

  public tabs = input.required<iTab[]>();
  public disableNext = input<boolean>(false);
  public initialTab = input<string>('');

  public clickTab = output<string>();
  public prev = output<{ current: string; prev: string }>();
  public next = output<{ current: string; next: string }>();

  public selectTab = model<string>('');

  public getIconSafe(iconFunction: NonNullable<iTab['icona']>): SafeHtml {
    let icon = this.safeIcons.get(iconFunction);

    if (!icon) {
      icon = createSafeIcon(iconFunction, { size: '1.2rem' }, this.sanitizer);
      this.safeIcons.set(iconFunction, icon);
    }

    return icon;
  }

  constructor() {
    effect(() => {
      const tabs = this.tabs();
      const initial = this.initialTab();

      if (tabs.length > 0) {
        const found = tabs.find((tab) => tab.id === initial);
        this.selectTab.set(found ? initial : tabs[0].id);
      }
    });
  }

  public clickTabFunc(value: iTab): void {
    if (this.selectTab() !== value.id) {
      this.selectTab.set(value.id);
      this.clickTab.emit(value.id);
      value.azione?.(value.id);
    }
  }

  public prevStep(): void {
    const tabs: iTab[] = this.tabs();
    const currentIndex = tabs.findIndex((x) => x.id === this.selectTab());
    const prevTab: iTab | undefined = tabs[currentIndex - 1];

    if (prevTab) {
      this.prev.emit({ current: this.selectTab(), prev: prevTab.id });
      this.selectTab.set(prevTab.id);
      prevTab.azione?.(prevTab.id);
    } else {
      this.prev.emit({ current: this.selectTab(), prev: '' });
    }
  }

  public nextStep(): void {
    const tabs: iTab[] = this.tabs();
    const currentIndex = tabs.findIndex((x) => x.id === this.selectTab());
    const nextTab: iTab | undefined = tabs[currentIndex + 1];

    if (nextTab) {
      this.next.emit({ current: this.selectTab(), next: nextTab.id });
      this.selectTab.set(nextTab.id);
      nextTab.azione?.(nextTab.id);
    } else {
      this.next.emit({ current: this.selectTab(), next: '' });
    }
  }
}
