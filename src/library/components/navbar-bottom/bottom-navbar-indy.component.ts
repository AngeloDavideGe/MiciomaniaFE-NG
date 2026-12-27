import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  model,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { getIconSafe, IconFunction } from '../../functions/icons.function';
import { PulsanteNavbar } from '../../interfaces/navbar.interface';

@Component({
  selector: 'app-bottom-navbar-indy',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bottom-navbar-indy.component.html',
  styleUrl: './bottom-navbar-indy.component.scss',
})
export class BottomNavbarComponent {
  private readonly sanitizer = inject(DomSanitizer);

  public selectPulsante = model<string>('');
  public pulsanti = input<PulsanteNavbar[]>([]);
  public altezzaNavbar = input<string>('4rem');
  public bottomOffsetRem = input<number>(0);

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
}
