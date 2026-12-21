import { FILE_ICONS } from '../../../../../../library/icons/files-icons.constant';
import { SOCIAL_ICONS } from '../../../../../../library/icons/social-icons.constant';
import { iTab } from '../../../../../../library/interfaces/navbar.interface';
import { ILang } from '../../../../../core/interfaces/lang.interface';
import { FeedTabs } from '../models/feed.model';

export function getFeedTabs(lang: ILang['Feed']['Tabs']): iTab[] {
  return [
    {
      id: FeedTabs.all,
      label: lang.Tutti,
      color: 'var(--primary-light)',
      icona: SOCIAL_ICONS.rss,
    },
    {
      id: FeedTabs.photo,
      label: lang.Foto,
      color: 'var(--primary-light)',
      icona: FILE_ICONS.image,
    },
    {
      id: FeedTabs.text,
      label: lang.Testo,
      color: 'var(--primary-light)',
      icona: FILE_ICONS.fileText,
    },
  ];
}
