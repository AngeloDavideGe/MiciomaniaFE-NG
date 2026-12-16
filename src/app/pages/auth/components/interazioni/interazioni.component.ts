import { Component, inject, OnInit } from '@angular/core';
import { SpinnerIndyComponent } from '../../../../../library/components/spinner/spinner-indy.component';
import { TabellaIndyComponent } from '../../../../../library/components/table/table-indy.component';
import { handlerFunc } from '../../../../../library/functions/handler.function';
import { AppConfigService } from '../../../../core/api/appConfig.service';
import { ContaierMicioComponent } from '../../../../shared/components/container-micio.component';
import { loadAllUsers } from '../../../../shared/functions/users.handler';
import { Interazione } from '../../../../shared/interfaces/opere.interface';
import { AuthService } from '../../../../shared/services/auth.service';
import { OpereService } from '../../../../shared/services/opere.service';
import { getInterazioniColumns } from './functions/interazioni.function';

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
  public readonly columns = getInterazioniColumns(this.lang);

  ngOnInit(): void {
    loadAllUsers(this.authService);
    handlerFunc<Interazione[]>({
      skipCall: this.opereService.interazioniLoaded,
      callHttp: () => this.opereService.getAllInterazioni(),
      nextCall: (interactions: Interazione[]) => {
        const idCurrentUser: string | undefined =
          this.authService.currentUser()?.id;

        this.opereService.interazioni.set(interactions);
        this.opereService.interazioniUser.set(
          interactions.filter(
            (interazione) =>
              interazione.user1 === idCurrentUser ||
              interazione.user2 === idCurrentUser,
          ),
        );
      },
      errorCall: () => (this.opereService.interazioniLoaded = false),
    });

    this.opereService.interazioniLoaded = true;
  }
}
