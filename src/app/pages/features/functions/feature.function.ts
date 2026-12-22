import { Router } from '@angular/router';
import { PulsanteNavbar } from '../../../../library/interfaces/navbar.interface';
import { COMMUNICATION_ICONS } from '../../../../library/icons/communication-icons.constant';
import { DATA_ICONS } from '../../../../library/icons/data-icons.constant';
import { FILE_ICONS } from '../../../../library/icons/files-icons.constant';
import { MULTIMEDIA_ICONS } from '../../../../library/icons/multimedia-icons.constant';
import { ILang } from '../../../core/interfaces/lang.interface';
import { User } from '../../../shared/interfaces/users.interface';

export function getBottomNavItems(
  router: Router,
  lang: ILang['Feature']['Navbar'],
  user: User | null,
): PulsanteNavbar[] {
  const icons = {
    manga: FILE_ICONS.fileText,
    songs: MULTIMEDIA_ICONS.music,
    games: MULTIMEDIA_ICONS.play,
    posts: COMMUNICATION_ICONS.messageCircle,
    ranking: DATA_ICONS.chartBar,
  };

  return [
    {
      id: 'manga',
      icon: icons.manga,
      text: lang.Manga,
      condition: !!user && user.admin.permessi.leggereManga,
      azione: () => router.navigate(['feature/manga']),
    },
    {
      id: 'canzoni',
      icon: icons.songs,
      text: lang.Canzoni,
      condition: !!user && user.admin.permessi.ascoltareCanzoni,
      azione: () => router.navigate(['feature/canzoni']),
    },
    {
      id: 'giochi',
      icon: icons.games,
      text: lang.Giochi,
      condition: !!user && user.admin.permessi.accessoGiochiMiciomani,
      azione: () => router.navigate(['feature/giochi']),
    },
    {
      id: 'feed',
      icon: icons.posts,
      text: lang.Post,
      condition: true,
      azione: () => router.navigate(['feature/feed']),
    },
    {
      id: 'classifica',
      icon: icons.ranking,
      text: lang.Classifica,
      condition: !!user && user.admin.permessi.visualizzaClassifica,
      azione: () => router.navigate(['feature/classifica']),
    },
  ];
}
