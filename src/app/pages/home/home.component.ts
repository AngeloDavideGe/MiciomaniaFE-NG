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
import { RightContentDirective } from '../../../library/components/navbar/navbar-indy.directive';
import { ToggleIndyComponent } from '../../../library/components/toggle/toggle-indy.component';
import { ConfirmService } from '../../../library/dialogs/confirm/confirm.service';
import { gestisciCursore } from '../../../library/functions/cursor.functions';
import { debounceTimeoutCustom } from '../../../library/functions/debounce.function';
import { handlerFunc } from '../../../library/functions/handler.function';
import { getIconSafe } from '../../../library/functions/icons.function';
import { removeLocalStorage } from '../../../library/functions/storage.function';
import { setTheme, ThemeMode } from '../../../library/functions/theme.function';
import { INTERFACE_ICONS } from '../../../library/icons/interface-icons.constant';
import { USER_ICONS } from '../../../library/icons/users-icons.constant';
import { iCard } from '../../../library/interfaces/card.interface';
import {
  ToggleProps,
  ToggleStyles,
} from '../../../library/interfaces/toggle.interface';
import { AppConfigService } from '../../core/api/appConfig.service';
import { ILang } from '../../core/interfaces/lang.interface';
import { ContaierMicioComponent } from '../../shared/components/container-micio.component';
import { loadAllUsers } from '../../shared/functions/users.handler';
import { CronUtenti, User } from '../../shared/interfaces/users.interface';
import { AuthService } from '../../shared/services/auth.service';
import { OpereService } from '../../shared/services/opere.service';
import { FooterComponent } from './components/ui/footer/footer.component';
import { SocialLinkComponent } from './components/ui/social-link/social-link.component';
import {
  accountToggleComputed,
  notificheToggleComputed,
  toggleStylesNotificheComputed,
  userPicComputed,
  usersPicComputed,
} from './functions/home-computed.functions';
import { getHomeIcons } from './functions/home-icons.functions';
import {
  defaultHomeArrayPags,
  getCategorieCard,
  getToggleProps,
} from './functions/home.functions';
import { UserReduced } from './models/home.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarIndyComponent,
    RightContentDirective,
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
  public readonly notificheIcon = INTERFACE_ICONS.bell;
  public readonly impostazioniIcon = INTERFACE_ICONS.settings;
  public readonly aggiungiAccountIcon = getIconSafe(USER_ICONS.userPlus);

  private openNow: boolean = true;
  public menuOpen = signal<string>('');
  public isMobile = signal<boolean>(window.innerWidth < 768);

  public lang = computed<ILang['Home']>(() => {
    this.appConfig.currentLang();
    return this.appConfig.lang.Home;
  });

  public cardsHome = computed<iCard[]>(() =>
    getCategorieCard(this.lang(), this.appConfig.config.picsPage),
  );

  public impostazioniToggle = computed<ToggleProps[]>(() =>
    getToggleProps(
      this.authService,
      this.opereService,
      this.router,
      this.confirmService,
      this.appConfig,
      this.lang().Toggle,
      getHomeIcons(),
      this.appConfig.theme(),
      (theme: ThemeMode) =>
        this.appConfig.theme.set(setTheme(this.keys.THEME_MODE, theme)),
    ),
  );

  public imgToggle = computed<string>(() =>
    userPicComputed(this.authService.currentUser(), this.pic),
  );

  public accountToggle = computed<ToggleProps[]>(() =>
    accountToggleComputed(
      this.authService.currentUser(),
      this.authService.accountsUser(),
      this.lang(),
      this.pic,
      (account: User) => {
        this.authService.currentUser.set(account);
        this.opereService.interazioniUser.set(null);
        this.menuOpen.set('');
      },
    ),
  );

  public userPic = computed<Record<string, UserReduced> | null>(() =>
    usersPicComputed(this.authService.users(), this.pic),
  );

  public notificheToggle = computed<ToggleProps[]>(() =>
    notificheToggleComputed(
      this.authService.notifiche(),
      this.userPic(),
      this.pic,
      this.router,
      this.authService.currentUser()?.admin.permessi || {},
    ),
  );

  public toggleStylesNotifiche = computed<ToggleStyles>(() =>
    toggleStylesNotificheComputed(this.isMobile()),
  );

  constructor() {
    effect(() => this.loadNotifiche());
    effect(() => this.updateUserEffect());
    effect(() =>
      gestisciCursore(this.appConfig.currentCursor(), this.appConfig.theme()),
    );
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
        this.opereService.interazioniUser.set(null);
      },
    });
  }

  private loadNotifiche(): void {
    const token: string = this.appConfig.token();
    const notifiche: CronUtenti[] = this.authService.notifiche();

    handlerFunc<CronUtenti[]>({
      skipCall: this.authService.notificheCaricate || !token,
      callHttp: () => this.authService.getNotifiche(),
      nextCall: (data: CronUtenti[]) => this.authService.notifiche.set(data),
      errorCall: () => (this.authService.notificheCaricate = false),
    });

    if (token && notifiche.length == 0) {
      this.authService.notificheCaricate = true;
    }
  }

  private updateUserEffect(): void {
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
  }
}
