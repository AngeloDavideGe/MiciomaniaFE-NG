import {
  Component,
  computed,
  effect,
  HostListener,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { CardIndyComponent } from '../../../library/components/card/card-indy.component';
import { NavbarIndyComponent } from '../../../library/components/navbar/navbar-indy.component';
import { ToggleIndyComponent } from '../../../library/components/toggle/toggle-indy.component';
import { ConfirmService } from '../../../library/dialogs/confirm/confirm.service';
import { gestisciCursore } from '../../../library/functions/cursor.functions';
import { debounceTimeoutCustom } from '../../../library/functions/debounce.function';
import { handlerFunc } from '../../../library/functions/handler.function';
import { getIconSafe } from '../../../library/functions/icons.function';
import { removeLocalStorage } from '../../../library/functions/storage.function';
import { setTheme, ThemeMode } from '../../../library/functions/theme.function';
import { ACTION_ICONS } from '../../../library/icons/actions-icons.constant';
import { DEVELOPMENT_ICONS } from '../../../library/icons/development-icons.constant';
import { INTERFACE_ICONS } from '../../../library/icons/interface-icons.constant';
import { LOCATION_ICONS } from '../../../library/icons/location-icons.constant';
import { STATUS_ICONS } from '../../../library/icons/status-icons.constant';
import { USER_ICONS } from '../../../library/icons/users-icons.constant';
import { UTILITY_ICONS } from '../../../library/icons/utility-icons.constant';
import { iCard } from '../../../library/interfaces/card.interface';
import {
  ToggleProps,
  ToggleStyles,
} from '../../../library/interfaces/toggle.interface';
import { AppConfigService } from '../../core/api/appConfig.service';
import { ILang } from '../../core/interfaces/lang.interface';
import { ContaierMicioComponent } from '../../shared/components/container-micio.component';
import { loadAllUsers } from '../../shared/functions/users.handler';
import {
  CronUtenti,
  User,
  UserParams,
} from '../../shared/interfaces/users.interface';
import { AuthService } from '../../shared/services/auth.service';
import { OpereService } from '../../shared/services/opere.service';
import {
  defaultHomeArrayPags,
  getCategorieCard,
  getToggleProps,
  HomeToggleIcons,
} from './functions/home.functions';
import { SocialLinkComponent } from './components/ui/social-link/social-link.component';
import { FooterComponent } from './components/ui/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarIndyComponent,
    ToggleIndyComponent,
    CardIndyComponent,
    ContaierMicioComponent,
    SocialLinkComponent,
    FooterComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  public readonly router = inject(Router);
  public readonly authService = inject(AuthService);
  private readonly appConfig = inject(AppConfigService);
  private readonly opereService = inject(OpereService);
  private readonly confirmService = inject(ConfirmService);

  public readonly pic = this.appConfig.config.defaultPicsUrl.user;
  public readonly picPage = this.appConfig.config.picsPage.home;
  public readonly maxUsers = this.appConfig.config.maxElement.users;
  private readonly keys = environment.LocalStorageKeys;
  public readonly arrayRaggi = defaultHomeArrayPags();
  public readonly notificheIcon = getIconSafe(INTERFACE_ICONS.bell, {
    stroke: 'currentColor',
  });
  public readonly impostazioniIcon = getIconSafe(INTERFACE_ICONS.settings, {
    stroke: 'currentColor',
  });
  public readonly aggiungiAccountIcon = getIconSafe(USER_ICONS.userPlus, {
    stroke: 'currentColor',
  });
  private readonly toggleIcons: HomeToggleIcons = {
    account: getIconSafe(USER_ICONS.userCircle),
    profile: getIconSafe(USER_ICONS.user),
    roles: getIconSafe(USER_ICONS.users),
    cursor: getIconSafe(LOCATION_ICONS.navigation),
    eyedropper: getIconSafe(LOCATION_ICONS.locate),
    feather: getIconSafe(ACTION_ICONS.edit),
    lightning: getIconSafe(UTILITY_ICONS.zap),
    wand: getIconSafe(ACTION_ICONS.sliders),
    screwdriver: getIconSafe(DEVELOPMENT_ICONS.code),
    cancel: getIconSafe(STATUS_ICONS.xCircle),
    globe: getIconSafe(LOCATION_ICONS.globe),
    selectedLanguage: getIconSafe(STATUS_ICONS.checkCircle),
    language: getIconSafe(LOCATION_ICONS.globe),
    light: getIconSafe(INTERFACE_ICONS.sun),
    dark: getIconSafe(INTERFACE_ICONS.moon),
    auth: getIconSafe(USER_ICONS.lock),
    logout: getIconSafe(USER_ICONS.logOut),
    login: getIconSafe(USER_ICONS.logIn),
  };

  private openNow: boolean = true;
  public menuOpen = signal<string>('');
  public isMobile = signal<boolean>(window.innerWidth < 768);
  public themeMode = signal<ThemeMode>(setTheme());

  public lang = computed<ILang['Home']>(() => {
    this.appConfig.currentLang();
    return this.appConfig.lang.Home;
  });

  public cardsHome = computed<iCard[]>(() => getCategorieCard(this.lang()));

  public impostazioniToggle = computed<ToggleProps[]>(() =>
    getToggleProps(
      this.authService,
      this.router,
      this.confirmService,
      this.appConfig,
      this.lang().Toggle,
      this.toggleIcons,
      this.themeMode(),
      (theme: ThemeMode) => this.themeMode.set(setTheme(theme)),
    ),
  );

  public imgToggle = computed<string>(() => {
    const user: User | null = this.authService.currentUser();

    if (!user || !user.credenziali || !user.credenziali.profilePic) {
      return this.pic;
    } else {
      return user.credenziali.profilePic;
    }
  });

  public accountToggle = computed<ToggleProps[]>(() => {
    const user: User | null = this.authService.currentUser();
    const accounts: User[] = this.authService.accountsUser();
    const lingua: ILang['Home'] = this.lang();

    return [
      {
        titolo: lingua.AccountMenuTitolo,
        menuElementi: accounts.map((account: User) => ({
          testo: account.credenziali.nome,
          sottotitolo: account.id,
          selezionato: account.id === user?.id,
          image: account?.credenziali?.profilePic || this.pic,
          condition: true,
          azione: () => {
            this.authService.currentUser.set(account);
            this.menuOpen.set('');
          },
        })),
      },
    ];
  });

  public userPic = computed<Record<string, UserReduced> | null>(() => {
    const users: UserParams[] = this.authService.users();

    if (users.length == 0) {
      return null;
    }

    return users.reduce(
      (record, utente) => {
        record[utente.id] = {
          nome: utente.nome,
          pic: utente.profilePic || this.pic,
        };

        return record;
      },
      {} as Record<string, UserReduced>,
    );
  });

  public notificheToggle = computed<ToggleProps[]>(() => {
    const notifiche: CronUtenti[] = this.authService.notifiche();
    const usersPic: Record<string, UserReduced> | null = this.userPic();

    if (notifiche.length == 0 || !usersPic) {
      return [];
    }

    const toggle: ToggleProps = {
      titolo: '',
      menuElementi: notifiche.map((x: CronUtenti) => ({
        azione: () => {},
        testo: x.idUtente + x.azione,
        condition: true,
        image: usersPic[x.idUtente]?.pic || this.pic,
      })),
    };

    return [toggle];
  });

  public toggleStylesNotifiche = computed<ToggleStyles>(() =>
    this.isMobile()
      ? { width: '100%', height: '100vh' }
      : {
          width: 'min(22rem, calc(100vw - 2rem))',
          height: 'min(32rem, calc(100vh - 5rem))',
        },
  );

  constructor() {
    effect(() => {
      this.authService.currentUser();

      if (this.openNow) {
        this.openNow = false;
      } else {
        this.opereService.canzoni.set([]);
        this.opereService.manga.set(null);
        this.opereService.opereUtente.set(null);

        this.opereService.mangaLoaded = false;
        this.opereService.canzoniLoaded = false;
      }
    });

    effect(() => this.loadNotifiche());
    effect(() => gestisciCursore(this.appConfig.currentCursor()));
  }

  ngOnInit(): void {
    loadAllUsers(this.authService);
  }

  @HostListener('window:resize')
  onResize = debounceTimeoutCustom(() => {
    this.isMobile.set(window.innerWidth < 768);
  });

  public logoutAllAccounts(): void {
    this.confirmService.confirmCustom({
      titolo: this.lang().LogoutAllTitolo,
      messaggio: this.lang().LogoutAllMessaggio,
      confirmFunc: () => {
        this.authService.currentUser.set(null);
        this.authService.accountsUser.set([]);
        removeLocalStorage(this.keys.CURRENT_USER);
        removeLocalStorage(this.keys.ACCOUNTS_USER);
        this.menuOpen.set('');
        this.authService.notifiche.set([]);
        this.authService.notificheCaricate = false;
      },
    });
  }

  private loadNotifiche(): void {
    const token: string = this.appConfig.token();

    handlerFunc<CronUtenti[]>({
      skipCall: this.authService.notificheCaricate || !token,
      callHttp: () => this.authService.getNotifiche(),
      nextCall: (data: CronUtenti[]) => this.authService.notifiche.set(data),
      errorCall: () => (this.authService.notificheCaricate = false),
    });

    if (token && this.authService.notifiche().length == 0) {
      this.authService.notificheCaricate = true;
    }
  }
}

interface UserReduced {
  nome: string;
  pic: string;
}
