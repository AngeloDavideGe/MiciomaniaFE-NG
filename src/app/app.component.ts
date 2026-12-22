import {
  ApplicationRef,
  Component,
  computed,
  HostListener,
  inject,
  OnInit,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Event, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { environment } from '../environments/environment';
import { gestisciCursore } from '../library/functions/cursor.functions';
import {
  callHttpFunc,
  handlerFunc,
} from '../library/functions/handler.function';
import { setLocalStorage } from '../library/functions/storage.function';
import { AudioComponent } from '../library/dialogs/audio/audio.component';
import { AudioService } from '../library/dialogs/audio/audio.service';
import { AppConfigService, LangEnum } from './core/api/appConfig.service';
import { FeedPostOld } from './shared/interfaces/opere.interface';
import { User } from './shared/interfaces/users.interface';
import { AuthService } from './shared/services/auth.service';
import { OpereService } from './shared/services/opere.service';
import { getLastPostsStorage } from './core/functions/core.function';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AudioComponent],
  template: `
    <main
      id="main"
      [style.padding-bottom.rem]="audioService.currentTrack() ? 6 : null"
    >
      <router-outlet />
    </main>
    <app-audio [bottomOffsetRem]="bottomOffset()" />
  `,
  styles: `
    #main {
      background-color: var(--background);
    }
  `,
})
export class AppComponent implements OnInit {
  public readonly audioService = inject(AudioService);
  private readonly authService = inject(AuthService);
  private readonly appConfig = inject(AppConfigService);
  private readonly opereService = inject(OpereService);
  private readonly appRef = inject(ApplicationRef);
  private readonly router = inject(Router);

  private readonly keys = environment.LocalStorageKeys;

  public bottomOffset = toSignal(
    this.router.events.pipe(
      filter((event: Event) => event instanceof NavigationEnd),
      map(() => (this.router.url.startsWith('/feature') ? 4 : 1)),
    ),
    { initialValue: 1 },
  );

  ngOnInit(): void {
    this.appConfig.requestToken(this.authService.currentUser());
    gestisciCursore(this.appConfig.currentCursor());

    handlerFunc<Event, boolean, boolean>({
      callHttp: () =>
        this.router.events.pipe(
          filter((event: Event) => event instanceof NavigationEnd),
        ),
      switchMapCall: () =>
        callHttpFunc<boolean>({
          callHttp: () => this.appRef.isStable,
          filterPredicate: (isStable: boolean) => isStable,
        }),
      nextCall: () => document.getElementById('app-loading-screen')?.remove(),
    });
  }

  @HostListener('window:beforeunload')
  setLocalStorageFunc(): void {
    setLocalStorage<User | null>(
      this.keys.CURRENT_USER,
      this.authService.currentUser(),
    );
    setLocalStorage<User[]>(
      this.keys.ACCOUNTS_USER,
      this.authService.accountsUser(),
    );
    setLocalStorage<LangEnum>(
      this.keys.CURRENT_LANG,
      this.appConfig.currentLang(),
    );
    setLocalStorage<string>(
      this.keys.CURRENT_CURSOR,
      this.appConfig.currentCursor(),
    );
    setLocalStorage<FeedPostOld>(
      this.keys.DATE_POSTS,
      getLastPostsStorage(
        this.opereService,
        this.appConfig.config.maxElement.postVisible,
      ),
    );
  }
}
