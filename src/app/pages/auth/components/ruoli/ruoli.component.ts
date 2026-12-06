import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormIndyComponent } from '../../../../../library/components/form/form-indy.component';
import { ModalIndyComponent } from '../../../../../library/components/modal/modal-indy.component';
import { TabellaIndyComponent } from '../../../../../library/components/table/table-indy.component';
import { TabsIndyComponent } from '../../../../../library/components/tabs/tabs-indy.component';
import { handlerFunc } from '../../../../../library/functions/handler.function';
import { ACTION_ICONS } from '../../../../../library/icons/actions-icons.constant';
import { INTERFACE_ICONS } from '../../../../../library/icons/interface-icons.constant';
import { RecordStruttura } from '../../../../../library/interfaces/form.interface';
import { capitalizeFirstLetter } from '../../../../../library/pipes/capitalize.pipe';
import { AppConfigService } from '../../../../core/api/appConfig.service';
import { ContaierMicioComponent } from '../../../../shared/components/container-micio.component';
import { Permessi, Ruolo } from '../../../../shared/enums/users.enum';
import { loadAllUsers } from '../../../../shared/functions/users.handler';
import { UserParams } from '../../../../shared/interfaces/users.interface';
import { AuthService } from '../../../../shared/services/auth.service';
import {
  getAzioniEditRuolo,
  getAzioniRuoli,
  getBadgeRuoli,
  getRuoliColum,
  getRuoliTabs,
  getUsersByRole,
} from './functions/ruoli.function';
import { TabsRuoli } from './models/ruoli.model';
import { SpinnerIndyComponent } from '../../../../../library/components/spinner/spinner-indy.component';

@Component({
  selector: 'app-ruoli',
  standalone: true,
  imports: [
    ContaierMicioComponent,
    TabellaIndyComponent,
    TabsIndyComponent,
    ModalIndyComponent,
    FormIndyComponent,
    SpinnerIndyComponent,
  ],
  templateUrl: './ruoli.component.html',
  styleUrl: './ruoli.component.scss',
})
export class RuoliComponent implements OnInit {
  private readonly appConfig = inject(AppConfigService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public readonly enumTabs = TabsRuoli;
  public readonly lang = this.appConfig.lang.Ruoli;
  public readonly picPage = this.appConfig.config.picsPage.ruoli;
  public readonly roles = Object.values(Ruolo);
  public readonly tabs = getRuoliTabs(this.lang.Tabs);
  public readonly badgeRuoli = getBadgeRuoli(this.roles);
  public readonly eyeIcon = INTERFACE_ICONS.eye;
  public readonly editIcon = ACTION_ICONS.edit;
  public readonly permessoEdit =
    !!this.authService.currentUser()?.admin.permessi[
      Permessi.modificaRuoliUtente
    ];
  public readonly azioni = getAzioniRuoli(this.lang, this.router, this.eyeIcon);
  public readonly azioniAll = [
    ...this.azioni,
    ...getAzioniEditRuolo(
      this.permessoEdit,
      this.lang,
      this.editIcon,
      (elem: UserParams) => this.openEditRole(elem),
    ),
  ];
  public readonly columns = getRuoliColum(this.lang);
  public readonly columnsAll = {
    ...this.columns,
    ruolo: {
      titolo: this.lang.Colonne.Ruolo,
      sortCol: true,
      formatCell: (value: Ruolo) => capitalizeFirstLetter(value),
    },
  };

  public currentTab = signal<string>(TabsRuoli.tutti);
  public editRuoloOpen = signal<boolean>(false);
  public selectedUser = signal<UserParams | null>(null);
  public allUsers = computed<UserParams[]>(() => this.authService.users());
  public usersByRole = computed<Record<Ruolo, UserParams[]>>(() =>
    getUsersByRole(this.roles, this.authService.users()),
  );
  public formEditRuolo = computed<RecordStruttura>(() => {
    const user = this.selectedUser();

    return {
      id: {
        titolo: this.lang.Modale.Form.IdUtente,
        validators: [],
        tipo: 'Text',
        valueInit: user?.id || '',
        readonly: true,
      },
      ruolo: {
        titolo: this.lang.Modale.Form.Ruolo,
        validators: [Validators.required],
        tipo: 'Select',
        valueInit: user?.ruolo || '',
        optionsSelect: this.roles,
        errorMessage: this.lang.Modale.Form.ErroreRuolo,
      },
    };
  });

  ngOnInit(): void {
    loadAllUsers(this.authService);
  }

  public openEditRole(user: UserParams): void {
    this.selectedUser.set(user);
    this.editRuoloOpen.set(true);
  }

  public updateRole(value: EditRoleFormValue): void {
    const user = this.selectedUser();

    if (!user) {
      return;
    }

    handlerFunc<void>({
      callHttp: () => this.authService.updateRuoloUtente(user.id, value.ruolo),
      nextCall: () => {
        this.authService.users.update((users: UserParams[]) =>
          users.map((item: UserParams) =>
            item.id === user.id ? { ...item, ruolo: value.ruolo } : item,
          ),
        );
        this.editRuoloOpen.set(false);
        this.selectedUser.set(null);
      },
    });
  }
}

interface EditRoleFormValue {
  id: string;
  ruolo: Ruolo;
}
