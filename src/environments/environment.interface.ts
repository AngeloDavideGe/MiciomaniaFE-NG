export interface IEnvironment {
  production: boolean;
  appConfigUrl: string;
  BE: {
    CS: string;
    PY: string;
    DB2: string;
  };
  LocalStorageKeys: {
    CURRENT_USER: string;
    ACCOUNTS_USER: string;
    AUTH_TOKEN: string;
    CURRENT_LANG: string;
    CURRENT_CURSOR: string;
    THEME_MODE: string;
    DATE_POSTS: string;
  };
}
