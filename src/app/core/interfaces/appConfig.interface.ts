export interface IAppConfig {
  HEADERS: {
    DB2: {
      KEY: string;
      STORAGE_KEY: string;
    };
  };
  maxElement: {
    users: number;
    elemPagine: number;
    postVisible: number;
    notifiche: number;
    like: number;
    saved: number;
  };
  defaultPicsUrl: {
    user: string;
    group: string;
    song: string;
    manga: string;
  };
  picsPage: {
    home: string;
    ruoli: string;
    profilo: string;
    canzoni: string;
    manga: string;
    classifica: string;
    giochi: string;
    feed: string;
  };
}
