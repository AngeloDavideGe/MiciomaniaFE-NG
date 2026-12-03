import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewChild,
} from '@angular/core';
import { ButtonIndyComponent } from '../../../../../../../library/components/button/button-indy.component';
import { FormIndyComponent } from '../../../../../../../library/components/form/form-indy.component';
import { MultiFormComponent } from '../../../../../../../library/components/multi-form/multi-form.component';
import { TabsIndyComponent } from '../../../../../../../library/components/tabs/tabs-indy.component';
import { handlerFunc } from '../../../../../../../library/functions/handler.function';
import { USER_ICONS } from '../../../../../../../library/icons/users-icons.constant';
import {
  RecordStruttura,
  RecordStrutturaMultiForm,
} from '../../../../../../../library/interfaces/form.interface';
import { iTab } from '../../../../../../../library/interfaces/navbar.interface';
import { AppConfigService } from '../../../../../../core/api/appConfig.service';
import { User } from '../../../../../../shared/interfaces/users.interface';
import { AuthService } from '../../../../../../shared/services/auth.service';
import {
  getChangePasswordForm,
  getEditUserForm,
} from '../../../../functions/auth.function';
import {
  EditUserFormValue,
  ChangePasswordFormValue,
} from '../../models/profilo.interface';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [
    ButtonIndyComponent,
    FormIndyComponent,
    MultiFormComponent,
    TabsIndyComponent,
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.scss',
})
export class EditUserComponent {
  private readonly authService = inject(AuthService);
  private readonly appConfig = inject(AppConfigService);
  public readonly lang = this.appConfig.lang.Profilo.EditUser;

  public currentUser = input.required<User | null>();
  public chiudi = output<void>();
  public currentTab = signal('user-data');
  public passwordFormValid = signal(false);

  public readonly tabs: iTab[] = [
    {
      id: 'user-data',
      label: this.lang.Tabs.DatiUtente,
      icona: USER_ICONS.user,
    },
    {
      id: 'password',
      label: this.lang.Tabs.Password,
      icona: USER_ICONS.lock,
    },
  ];

  public formEditUser = computed<RecordStrutturaMultiForm>(() =>
    getEditUserForm(this.currentUser(), this.lang, []),
  );
  public readonly formChangePassword: RecordStruttura = getChangePasswordForm(
    this.lang,
  );

  @ViewChild('passwordForm') private passwordForm?: FormIndyComponent;

  public submitPassword(): void {
    this.passwordForm?.onSubmit();
  }

  public updateUser(value: EditUserFormValue): void {
    const user: User | null = this.currentUser();

    if (!user) {
      return;
    }

    const updatedUser: User = {
      ...user,
      credenziali: {
        ...user.credenziali,
        nome: value.account.nome,
        email: value.account.email,
        password: '',
      },
      iscrizione: {
        ...user.iscrizione,
        squadra: value.iscrizione.squadra || null,
        provincia:
          `${value.iscrizione.provincia} (${value.iscrizione.regione})` || null,
      },
      admin: {
        ...user.admin,
      },
      profile: {
        ...user.profile,
        compleanno: value.profile.compleanno || null,
        social: value.social
          .filter((social) => social.piattaforma && social.link)
          .reduce<Record<string, string>>(
            (social, item) => ({
              ...social,
              [item.piattaforma.trim()]: item.link.trim(),
            }),
            {},
          ),
      },
    };

    handlerFunc<void>({
      callHttp: () => this.authService.updateUser(updatedUser, true),
      nextCall: () => {
        const safeUser: User = {
          ...updatedUser,
          credenziali: {
            ...updatedUser.credenziali,
            password: '',
          },
        };
        this.authService.currentUser.set(safeUser);
        this.authService.accountsUser.update((accounts: User[]) =>
          accounts.map((account: User) =>
            account.id === safeUser.id ? safeUser : account,
          ),
        );
        this.chiudi.emit();
      },
    });
  }

  public changePassword(value: ChangePasswordFormValue): void {
    const user: User | null = this.currentUser();

    if (!user) {
      return;
    }

    handlerFunc<void>({
      callHttp: () =>
        this.authService.updateUser(user, true, {
          password: value.password,
          newPassword: value.newPassword,
        }),
      nextCall: () => this.chiudi.emit(),
    });
  }
}
