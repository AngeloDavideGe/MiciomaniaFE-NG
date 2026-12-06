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

  public getIconSafe(iconFunction: IconFunction): SafeHtml {
    let icon = getIconSafe(
      iconFunction,
      { stroke: 'currentColor', size: '1.2rem' },
      this.sanitizer,
    );

    return icon;
  }

  public clickPulsante(pulsante: PulsanteNavbar): void {
    this.selectPulsante.update((x: string) =>
      pulsante.id === x ? '' : pulsante.id,
    );
    pulsante.azione();
  }
}
