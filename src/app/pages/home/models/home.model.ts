import type { IconFunction } from '../../../../library/functions/icons.function';

export const RecordNotifiche: Record<string, string> = {
  Manga: 'manga',
  Posts: 'posts/ultimi-post',
  Admin: 'home/admin',
  Games: 'games',
  Profilo: 'posts/profilo',
  MangaParodia: 'manga/manga-miciomani',
  CanzoneParodia: 'canzoni',
  Interazioni: 'home/interazioni',
};

export interface UserReduced {
  nome: string;
  pic: string;
}

export interface HomeToggleIcons {
  account: IconFunction;
  profile: IconFunction;
  roles: IconFunction;
  cursor: IconFunction;
  eyedropper: IconFunction;
  feather: IconFunction;
  lightning: IconFunction;
  wand: IconFunction;
  screwdriver: IconFunction;
  cancel: IconFunction;
  globe: IconFunction;
  selectedLanguage: IconFunction;
  language: IconFunction;
  light: IconFunction;
  dark: IconFunction;
  auth: IconFunction;
  logout: IconFunction;
  login: IconFunction;
}
