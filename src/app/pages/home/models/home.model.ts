import { SafeHtml } from '@angular/platform-browser';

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
  account: SafeHtml;
  profile: SafeHtml;
  roles: SafeHtml;
  cursor: SafeHtml;
  eyedropper: SafeHtml;
  feather: SafeHtml;
  lightning: SafeHtml;
  wand: SafeHtml;
  screwdriver: SafeHtml;
  cancel: SafeHtml;
  globe: SafeHtml;
  selectedLanguage: SafeHtml;
  language: SafeHtml;
  light: SafeHtml;
  dark: SafeHtml;
  auth: SafeHtml;
  logout: SafeHtml;
  login: SafeHtml;
}
