import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { TabsIndyComponent } from '../../../../../library/components/tabs/tabs-indy.component';
import { handlerFunc } from '../../../../../library/functions/handler.function';
import { getIconSafe } from '../../../../../library/functions/icons.function';
import { COMMUNICATION_ICONS } from '../../../../../library/icons/communication-icons.constant';
import { SOCIAL_ICONS } from '../../../../../library/icons/social-icons.constant';
import { iTab } from '../../../../../library/interfaces/navbar.interface';
import { AppConfigService } from '../../../../core/api/appConfig.service';
import { CardMicioComponent } from '../../../../shared/components/card-micio/card-micio.component';
import { ContaierMicioComponent } from '../../../../shared/components/container-micio.component';
import { FeedPost } from '../../../../shared/interfaces/opere.interface';
import { OpereService } from '../../../../shared/services/opere.service';
import { getFeedTabs } from './functions/feed.function';
import { FeedTabs } from './models/feed.model';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CardMicioComponent, ContaierMicioComponent, TabsIndyComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.scss',
})
export class FeedComponent implements OnInit {
  public readonly opereService = inject(OpereService);
  private readonly appConfig = inject(AppConfigService);

  public readonly lang = this.appConfig.lang.Feed;
  public readonly defaultPic = this.appConfig.config.defaultPicsUrl.user;
  public readonly picPage = this.appConfig.config.picsPage.feed;
  public readonly feedTabs = FeedTabs;
  public readonly currentTab = signal<string>(FeedTabs.all);
  public readonly tabs: iTab[] = getFeedTabs(this.lang.Tabs);

  public readonly heartIcon: SafeHtml = getIconSafe(SOCIAL_ICONS.heart, {
    size: '1.45rem',
  });
  public readonly commentIcon: SafeHtml = getIconSafe(
    COMMUNICATION_ICONS.messageCircle,
    { size: '1.45rem' },
  );
  public readonly bookmarkIcon: SafeHtml = getIconSafe(SOCIAL_ICONS.bookmark, {
    size: '1.45rem',
  });
  public readonly emptyIcon: SafeHtml = getIconSafe(
    COMMUNICATION_ICONS.messageSquare,
    { size: '2rem' },
  );

  public likedPosts: Record<number, boolean> = {};
  public savedPosts: Record<number, boolean> = {};

  public filteredPosts = computed<FeedPost[]>(() => {
    const posts = this.opereService.lastPosts();
    const tab = this.currentTab();

    if (tab === FeedTabs.photo) {
      return posts.filter((post) => !!post.immaginePost);
    }

    if (tab === FeedTabs.text) {
      return posts.filter((post) => !post.immaginePost);
    }

    return posts;
  });

  public filteredOldPosts = computed<FeedPost[]>(() => {
    const newPostIds = new Set(
      this.opereService.lastPosts().map((post) => post.id),
    );
    const posts = this.opereService
      .lastDatePosts()
      .feeds.filter((post) => !newPostIds.has(post.id));
    const tab = this.currentTab();

    if (tab === FeedTabs.photo) {
      return posts.filter((post) => !!post.immaginePost);
    }

    if (tab === FeedTabs.text) {
      return posts.filter((post) => !post.immaginePost);
    }

    return posts;
  });

  public emptyTitle = computed<string>(() => {
    switch (this.currentTab()) {
      case FeedTabs.photo:
        return this.lang.NessunaFoto;
      case FeedTabs.text:
        return this.lang.NessunTesto;
      default:
        return this.lang.NessunPost;
    }
  });

  public emptyDescription = computed<string>(() => {
    switch (this.currentTab()) {
      case FeedTabs.photo:
        return this.lang.DescrizioneVuotoFoto;
      case FeedTabs.text:
        return this.lang.DescrizioneVuotoTesto;
      default:
        return this.lang.DescrizioneVuoto;
    }
  });

  ngOnInit(): void {
    handlerFunc({
      skipCall: this.opereService.lastPostsLoaded,
      callHttp: () => this.opereService.getLastPosts(),
      nextCall: (posts: FeedPost[]) => this.opereService.lastPosts.set(posts),
      errorCall: () => (this.opereService.lastPostsLoaded = false),
    });

    this.opereService.lastPostsLoaded = true;
  }

  public toggleLike(post: FeedPost): void {
    this.likedPosts = {
      ...this.likedPosts,
      [post.id]: !this.likedPosts[post.id],
    };
  }

  public toggleSaved(post: FeedPost): void {
    this.savedPosts = {
      ...this.savedPosts,
      [post.id]: !this.savedPosts[post.id],
    };
  }
}
