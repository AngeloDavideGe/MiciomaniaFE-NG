import { IEnvironment } from './environment.interface';

export const environment: IEnvironment = {
  production: true,
  appConfigUrl: 'assets/data/appConfig.prod.json',
  BE: {
    CS: 'http://localhost:5019/api/',
    PY: 'http://localhost:5000/api/',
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
