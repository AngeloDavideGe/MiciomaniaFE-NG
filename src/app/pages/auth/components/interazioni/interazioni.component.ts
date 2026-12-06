import { Component, inject, OnInit, signal } from '@angular/core';
import { TabellaIndyComponent } from '../../../../../library/components/table/table-indy.component';
import { handlerFunc } from '../../../../../library/functions/handler.function';
import { RecordColonne } from '../../../../../library/interfaces/table.interface';
import { AppConfigService } from '../../../../core/api/appConfig.service';
import { ContaierMicioComponent } from '../../../../shared/components/container-micio.component';
import { loadAllUsers } from '../../../../shared/functions/users.handler';
import { Interazione } from '../../../../shared/interfaces/opere.interface';
import { AuthService } from '../../../../shared/services/auth.service';
import { OpereService } from '../../../../shared/services/opere.service';
import { dateFormat } from '../../../../../library/pipes/date-format.pipe';
import { SpinnerIndyComponent } from '../../../../../library/components/spinner/spinner-indy.component';

@Component({
  selector: 'app-interazioni',
  standalone: true,
  imports: [ContaierMicioComponent, TabellaIndyComponent, SpinnerIndyComponent],
  templateUrl: './interazioni.component.html',
  styleUrl: './interazioni.component.scss',
})
export class InterazioniComponent implements OnInit {
  private readonly appConfig = inject(AppConfigService);
  private readonly authService = inject(AuthService);
  public readonly opereService = inject(OpereService);

  public readonly lang = this.appConfig.lang.Interazioni;
  public readonly picPage = this.appConfig.config.picsPage.ruoli;

  public readonly columns: Partial<RecordColonne<Interazione>> = {
    id: {
      titolo: this.lang.Colonne.Id,
      sortCol: true,
    },
    user1: {
      titolo: this.lang.Colonne.Utente1,
      sortCol: true,
    },
    user2: {
      titolo: this.lang.Colonne.Utente2,
      sortCol: true,
    },
    conteggio: {
      titolo: this.lang.Colonne.Conteggio,
      sortCol: true,
    },
    ultimoInvio: {
      titolo: this.lang.Colonne.UltimoInvio,
      formatCell: (value: Date) => dateFormat(value, 'dd mmmm yyyy - hh:mm'),
    },
  };

  ngOnInit(): void {
    loadAllUsers(this.authService);
    handlerFunc<Interazione[]>({
      skipCall: this.opereService.interazioniLoaded,
      callHttp: () => this.opereService.getAllInterazioni(),
      nextCall: (interactions: Interazione[]) =>
        this.opereService.interazioni.set(interactions),

      errorCall: () => (this.opereService.interazioniLoaded = false),
    });

    this.opereService.interazioniLoaded = true;
  }
}
