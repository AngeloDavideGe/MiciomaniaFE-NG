import { Router } from '@angular/router';
import { ConfirmService } from '../../../../library/dialogs/confirm/confirm.service';
import { ThemeMode } from '../../../../library/functions/theme.function';
import { ACTION_ICONS } from '../../../../library/icons/actions-icons.constant';
import { DEVELOPMENT_ICONS } from '../../../../library/icons/development-icons.constant';
import { LOCATION_ICONS } from '../../../../library/icons/location-icons.constant';
import { UTILITY_ICONS } from '../../../../library/icons/utility-icons.constant';
import { iCard } from '../../../../library/interfaces/card.interface';
import { RaggioPage } from '../../../../library/interfaces/pagination.interface';
import { ToggleProps } from '../../../../library/interfaces/toggle.interface';
import {
  AppConfigService,
  LangEnum,
} from '../../../core/api/appConfig.service';
import { IAppConfig } from '../../../core/interfaces/appConfig.interface';
import { ILang } from '../../../core/interfaces/lang.interface';
import { Permessi } from '../../../shared/enums/users.enum';
import { User } from '../../../shared/interfaces/users.interface';
import { AuthService } from '../../../shared/services/auth.service';
import { HomeToggleIcons } from '../models/home.model';
import { OpereService } from '../../../shared/services/opere.service';

export function getCategorieCard(
  lang: ILang['Home'],
  picsPage: IAppConfig['picsPage'],
): iCard[] {
  return [
    {
      titolo: lang.Card1.titolo,
      descrizione: lang.Card1.descrizione,
      bottone: lang.Card1.bottone,
      urlPic: picsPage.manga,
      routerLink: 'feature/manga',
      color: 'var(--primary)',
    },
    {
      titolo: lang.Card2.titolo,
      descrizione: lang.Card2.descrizione,
      bottone: lang.Card2.bottone,
      urlPic: picsPage.canzoni,
      routerLink: 'feature/canzoni',
      color: 'var(--primary)',
    },
    {
      titolo: lang.Card3.titolo,
      descrizione: lang.Card3.descrizione,
      bottone: lang.Card3.bottone,
      urlPic: picsPage.giochi,
      routerLink: 'feature/giochi',
      color: 'var(--primary)',
    },
    {
      titolo: lang.Card4.titolo,
      descrizione: lang.Card4.descrizione,
      bottone: lang.Card4.bottone,
      urlPic: picsPage.classifica,
      routerLink: 'feature/classifica',
      color: 'var(--primary)',
    },
    {
      titolo: lang.Card5.titolo,
      descrizione: lang.Card5.descrizione,
      bottone: lang.Card5.bottone,
      urlPic: picsPage.feed,
      routerLink: 'feature/feed',
      color: 'var(--primary)',
    },
  ];
}

export function getToggleProps(
  authService: AuthService,
  opereService: OpereService,
  router: Router,
  confirmService: ConfirmService,
  appConfig: AppConfigService,
  lang: ILang['Home']['Toggle'],
  icons: HomeToggleIcons,
  themeMode: ThemeMode,
  changeTheme: (theme: ThemeMode) => void,
): ToggleProps[] {
  const accountsUser: User[] = authService.accountsUser();
  const currentUser: User | null = authService.currentUser();

  return [
    {
      titolo: lang.Account,
      icona: icons.account,
      menuElementi: [
        {
          testo: lang.Profilo,
          icona: icons.profile,
          condition: !!currentUser,
          azione: () => router.navigate(['auth/user/' + currentUser?.id]),
        },
        {
          testo: lang.Ruoli,
          icona: icons.roles,
          condition:
            !!currentUser?.admin.permessi[Permessi.visualizzaRuoliUtente],
          azione: () => router.navigate(['auth/ruoli']),
        },
        {
          testo: lang.Interazioni,
          icona: icons.roles,
          condition:
            !!currentUser?.admin.permessi[Permessi.visualizzaRuoliUtente],
          azione: () => router.navigate(['auth/interazioni']),
        },
      ],
    },
    {
      titolo: lang.Cursore,
      icona: icons.cursor,
      menuElementi: [
        {
          testo: lang.CursoreContagocce,
          icona: icons.eyedropper,
          condition: true,
          azione: () =>
            appConfig.currentCursor.set(
              LOCATION_ICONS.locate({ stroke: '#000000' }),
            ),
        },
        {
          testo: lang.CursorePiuma,
          icona: icons.feather,
          condition: true,
          azione: () =>
            appConfig.currentCursor.set(
              ACTION_ICONS.edit({ stroke: '#000000' }),
            ),
        },
        {
          testo: lang.CursoreFulmine,
          icona: icons.lightning,
          condition: true,
          azione: () =>
            appConfig.currentCursor.set(
              UTILITY_ICONS.zap({ stroke: '#000000' }),
            ),
        },
        {
          testo: lang.CursoreBacchetta,
          icona: icons.wand,
          condition: true,
          azione: () =>
            appConfig.currentCursor.set(
              ACTION_ICONS.sliders({ stroke: '#000000' }),
            ),
        },
        {
          testo: lang.CursoreCacciavite,
          icona: icons.screwdriver,
          condition: true,
          azione: () =>
            appConfig.currentCursor.set(
              DEVELOPMENT_ICONS.code({ stroke: '#000000' }),
            ),
        },
        {
          testo: lang.CursoreDisattiva,
          icona: icons.cancel,
          condition: true,
          azione: () => appConfig.currentCursor.set(''),
        },
      ],
    },
    {
      titolo: lang.Lingua,
      icona: icons.globe,
      menuElementi: Object.values(LangEnum).map((x: LangEnum) => {
        return {
          testo: x.toUpperCase(),
          icona:
            x === appConfig.currentLang()
              ? icons.selectedLanguage
              : icons.language,
          condition: true,
          selezionato: appConfig.currentLang() == x,
          azione: () => appConfig.changeLang(x),
        };
      }),
    },
    {
      titolo: lang.Modalita,
      icona: themeMode === 'light' ? icons.light : icons.dark,
      menuElementi: [
        {
          testo: lang.Light,
          icona: icons.light,
          selezionato: themeMode === 'light',
          condition: true,
          azione: () => changeTheme('light'),
        },
        {
          testo: lang.Dark,
          icona: icons.dark,
          selezionato: themeMode === 'dark',
          condition: true,
          azione: () => changeTheme('dark'),
        },
      ],
    },
    {
      titolo: lang.Auth,
      icona: icons.auth,
      menuElementi: [
        {
          testo: lang.Esci,
          icona: icons.logout,
          condition: !!currentUser,
          azione: () => {
            confirmService.confirmCustom({
              titolo: lang.LogoutTitolo,
              messaggio: `${lang.LogoutMessaggio} ${currentUser?.id}?`,
              confirmFunc: () => {
                if (accountsUser.length > 1 && currentUser) {
                  authService.accountsUser.update((x: User[]) =>
                    x.filter((y: User) => y.id != currentUser.id),
                  );
                  const nextUser = authService.accountsUser()[0];
                  if (nextUser) {
                    authService.currentUser.set(nextUser);
                  } else {
                    authService.currentUser.set(null);
                    router.navigate(['auth/login']);
                  }
                } else {
                  authService.accountsUser.set([]);
                  authService.currentUser.set(null);
                  authService.notifiche.set([]);
                  authService.notificheCaricate = false;
                  opereService.interazioniUser.set(null);
                }
              },
            });
          },
        },
        {
          testo: lang.Login,
          icona: icons.login,
          condition: !currentUser,
          azione: () => router.navigate(['auth/login']),
        },
      ],
    },
  ];
}

export function defaultHomeArrayPags(): RaggioPage[] {
  return [
    ...[5, 4, 3, 2].map((x: number) => ({
      width: 40 + 344 * x,
      raggio: x,
    })),
    {
      width: 0,
      raggio: 1,
    },
  ];
}
