import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
  model,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe, IconFunction } from '../../functions/icons.function';
import { PulsanteNavbar } from '../../interfaces/navbar.interface';
import {
  CenterContentDirective,
  LeftContentDirective,
  RightContentDirective,
} from './navbar-indy.directive';

@Component({
  selector: 'app-navbar-indy',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar-indy.component.html',
  styleUrl: './navbar-indy.component.scss',
})
export class NavbarIndyComponent {
  private readonly sanitizer = inject(DomSanitizer);

  public selectPulsante = model<string>('');
  public pulsantiInizio = input<PulsanteNavbar[]>([]);
  public pulsantiCentro = input<PulsanteNavbar[]>([]);
  public pulsantiFine = input<PulsanteNavbar[]>([]);
  public altezzaNavbar = input<string>('3.5rem');

  public leftContent = contentChild(LeftContentDirective);
  public centerContent = contentChild(CenterContentDirective);
  public rightContent = contentChild(RightContentDirective);

  public hasLeftContent = computed<boolean>(() =>
    this.hasContent(this.leftContent(), this.pulsantiInizio()),
  );

  public hasCenterContent = computed<boolean>(() =>
    this.hasContent(this.centerContent(), this.pulsantiCentro()),
  );

  public hasRightContent = computed<boolean>(() =>
    this.hasContent(this.rightContent(), this.pulsantiFine()),
  );

  public getIconSafe(iconFunction: IconFunction): SafeHtml {
    return getIconSafe(
      iconFunction,
      { stroke: 'currentColor', size: '1.2rem' },
      this.sanitizer,
    );
  }

  public clickPulsante(pulsante: PulsanteNavbar): void {
    this.selectPulsante.update((x: string) =>
      pulsante.id === x ? '' : pulsante.id,
    );
    pulsante.azione();
  }

  private hasContent<T extends object>(
    content: T | undefined,
    pulsanti: PulsanteNavbar[],
  ): boolean {
    return (
      !!content ||
      pulsanti.some((pulsante: PulsanteNavbar) => pulsante.condition)
    );
  }
}
