import {
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ModalIndyComponent } from '../../../../../library/components/modal/modal-indy.component';
import { TabsIndyComponent } from '../../../../../library/components/tabs/tabs-indy.component';
import { handlerFunc } from '../../../../../library/functions/handler.function';
import { getIconSafe } from '../../../../../library/functions/icons.function';
import { paraMapCustom } from '../../../../../library/functions/router.function';
import { ACTION_ICONS } from '../../../../../library/icons/actions-icons.constant';
import { INTERFACE_ICONS } from '../../../../../library/icons/interface-icons.constant';
import { LOCATION_ICONS } from '../../../../../library/icons/location-icons.constant';
import { SOCIAL_ICONS } from '../../../../../library/icons/social-icons.constant';
import { USER_ICONS } from '../../../../../library/icons/users-icons.constant';
import { iTab } from '../../../../../library/interfaces/navbar.interface';
import { DateFormatPipe } from '../../../../../library/pipes/date-format.pipe';
import { AppConfigService } from '../../../../core/api/appConfig.service';
import { ContaierMicioComponent } from '../../../../shared/components/container-micio.component';
import { loadAllUsers } from '../../../../shared/functions/users.handler';
import { User } from '../../../../shared/interfaces/users.interface';
import { AuthService } from '../../../../shared/services/auth.service';
import { OpereService } from '../../../../shared/services/opere.service';
import { EditUserComponent } from './components/edit-user/edit-user.component';
import { PostsUserComponent } from './components/posts-user/posts-user.component';
import { getProfiloTabs } from './functions/profilo.function';
import { iProfilo, ProfilePost, TabsProfilo } from './models/profilo.model';
import { Interazione } from '../../../../shared/interfaces/opere.interface';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    ContaierMicioComponent,
    TabsIndyComponent,
    ModalIndyComponent,
    EditUserComponent,
    DateFormatPipe,
    PostsUserComponent,
  ],
  templateUrl: './profilo.component.html',
  styleUrl: './profilo.component.scss',
})
export class ProfileComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly opereService = inject(OpereService);
  private readonly appConfig = inject(AppConfigService);

  public readonly lang = this.appConfig.lang.Profilo;
  public readonly tabs: iTab[] = getProfiloTabs(this.lang.Tabs);
  public readonly defaultPic = this.appConfig.config.defaultPicsUrl.user;
  public readonly picPage = this.appConfig.config.picsPage.profilo;
  public readonly roleIcon: SafeHtml = getIconSafe(SOCIAL_ICONS.star, {
    stroke: 'currentColor',
    size: '1em',
    fill: 'white',
  });
  public readonly editIcon: SafeHtml = getIconSafe(ACTION_ICONS.edit, {
    stroke: 'currentColor',
    size: '1em',
  });
  public readonly interactionIcon: SafeHtml = getIconSafe(USER_ICONS.userPlus, {
    stroke: 'currentColor',
    size: '1em',
  });
  public readonly birthdayIcon: SafeHtml = getIconSafe(
    INTERFACE_ICONS.calendar,
    { stroke: 'currentColor', size: '1em' },
  );
  public readonly locationIcon: SafeHtml = getIconSafe(LOCATION_ICONS.mapPin, {
    stroke: 'currentColor',
    size: '1em',
  });

  public currentTab = signal<string>(TabsProfilo.text);
  public editProfiloOpen = signal<boolean>(false);
  public interactionLoading = signal<boolean>(false);
  public interactionCount = signal<number>(0);
  public profilo = signal<iProfilo | null>(null);
  private destroy$ = new Subject<void>();

  public user = computed<User>(() => this.profilo()?.user || ({} as User));
  public posts = computed<ProfilePost[]>(() => this.profilo()?.tweets || []);
  public currentUser = computed<User | null>(() =>
    this.authService.currentUser(),
  );
  public isPersonalProfile = computed<boolean>(
    () => !!this.user() && this.user()?.id === this.currentUser()?.id,
  );

  ngOnInit(): void {
    paraMapCustom({
      route: this.route,
      nameParam: 'id',
      destroy: this.destroy$,
      func: (id: string) => {
        this.loadProfile(id);
        this.loadInteractionCount(id);
      },
    });

    loadAllUsers(this.authService);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadProfile(idUser: string): void {
    handlerFunc<iProfilo | null>({
      skipCall: !!this.authService.profiliCaricati[idUser],
      destroy$: this.destroy$,
      callHttp: () => this.authService.getProfiloById(idUser),
      elseCall: () => {
        this.profilo.set(this.authService.profiliCaricati[idUser]);
      },
      nextCall: (data: iProfilo | null) => {
        if (!data) {
          this.router.navigate(['home']);
          return;
        }

        this.profilo.set(data);
        this.authService.profiliCaricati[idUser] = data;

        const accountPersonale: User | undefined = this.authService
          .accountsUser()
          .find((x: User) => x.id == idUser);

        if (accountPersonale) {
          this.authService.accountsUser.update((users: User[]) =>
            users.map((user: User) => (user.id == idUser ? data.user : user)),
          );
        }
      },
    });
  }

  private loadInteractionCount(profileId: string): void {
    const currentUser = this.currentUser();

    if (!currentUser || currentUser.id === profileId) {
      this.interactionLoading.set(false);
      return;
    }

    this.interactionLoading.set(true);
    this.interactionCount.set(0);

    handlerFunc<Interazione[]>({
      callHttp: () => this.opereService.getAllInterazioniById(currentUser.id),
      nextCall: (interactions) => {
        this.opereService.interazioniUser.set(interactions);

        const relation = interactions.find(
          (interaction) =>
            (interaction.user1 === currentUser.id &&
              interaction.user2 === profileId) ||
            (interaction.user1 === profileId &&
              interaction.user2 === currentUser.id),
        );

        this.interactionCount.set(relation?.conteggio || 0);
      },
      finalizeCall: () => this.interactionLoading.set(false),
    });
  }

  public openEditProfile(): void {
    if (this.isPersonalProfile()) {
      this.editProfiloOpen.set(true);
    }
  }

  public interactWithProfile(): void {
    const currentUser = this.currentUser();
    const profileUser = this.user();

    if (
      !currentUser ||
      !profileUser.id ||
      currentUser.id === profileUser.id ||
      this.interactionLoading()
    ) {
      return;
    }

    this.interactionLoading.set(true);
    handlerFunc<void>({
      callHttp: () =>
        this.opereService.upsertInterazione(currentUser.id, profileUser.id),
      nextCall: () => {
        if (this.user().id === profileUser.id) {
          this.interactionCount.update((count) => count + 1);
        }
      },
      finalizeCall: () => this.interactionLoading.set(false),
    });
  }
}
