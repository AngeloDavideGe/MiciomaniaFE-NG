import { FILE_ICONS } from '../../../../../../library/icons/files-icons.constant';
import { SOCIAL_ICONS } from '../../../../../../library/icons/social-icons.constant';
import { iTab } from '../../../../../../library/interfaces/navbar.interface';
import { ILang } from '../../../../../core/interfaces/lang.interface';
import { FeedPost } from '../../../../../shared/interfaces/opere.interface';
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

export function getPostsComputed(tab: string, posts: FeedPost[]): FeedPost[] {
  switch (tab) {
    case FeedTabs.photo:
      return posts.filter((post) => !!post.immaginePost);
    case FeedTabs.text:
      return posts.filter((post) => !post.immaginePost);
    default:
      return posts;
  }
}

export function getPostsTitleComputed(
  tab: string,
  lang: ILang['Feed'],
): string {
  switch (tab) {
    case FeedTabs.photo:
      return lang.NessunaFoto;
    case FeedTabs.text:
      return lang.NessunTesto;
    default:
      return lang.NessunPost;
  }
}

export function getPostsDescriptionComputed(
  tab: string,
  lang: ILang['Feed'],
): string {
  switch (tab) {
    case FeedTabs.photo:
      return lang.DescrizioneVuotoFoto;
    case FeedTabs.text:
      return lang.DescrizioneVuotoTesto;
    default:
      return lang.DescrizioneVuoto;
  }
}
