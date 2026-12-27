import {
  ApplicationRef,
  Component,
  HostListener,
  inject,
  OnInit,
} from '@angular/core';
import { Event, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { environment } from '../environments/environment';
import { gestisciCursore } from '../library/functions/cursor.functions';
import {
  callHttpFunc,
  handlerFunc,
} from '../library/functions/handler.function';
import { setLocalStorage } from '../library/functions/storage.function';
import { AppConfigService, LangEnum } from './core/api/appConfig.service';
import { getLastPostsStorage } from './core/functions/core.function';
import { FeedPostOld } from './shared/interfaces/opere.interface';
import { User } from './shared/interfaces/users.interface';
import { AuthService } from './shared/services/auth.service';
import { OpereService } from './shared/services/opere.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main id="main">
      <router-outlet />
    </main>
  `,
  styles: `
    #main {
      background-color: var(--background);
    }
  `,
})
export class AppComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly appConfig = inject(AppConfigService);
  private readonly opereService = inject(OpereService);
  private readonly appRef = inject(ApplicationRef);
  private readonly router = inject(Router);

  private readonly keys = environment.LocalStorageKeys;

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
