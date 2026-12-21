import { IEnvironment } from './environment.interface';

export const environment: IEnvironment = {
  production: false,
  appConfigUrl: 'assets/data/appConfig.json',
  BE: {
    CS: '/becs',
    PY: '/bepy',
    DB2: 'https://qxstdfesxeseopikjayt.supabase.co/rest/v1/',
  },
  LocalStorageKeys: {
    CURRENT_USER: 'currentUtente',
    ACCOUNTS_USER: 'accountsUtente',
    AUTH_TOKEN: 'authToken',
    CURRENT_LANG: 'currentLingua',
    CURRENT_CURSOR: 'currentCursor',
    THEME_MODE: 'currentTheme',
    DATE_POSTS: 'lastDatePosts',
  },
};
