import { FeedPost, FeedPostOld } from '../../shared/interfaces/opere.interface';
import { OpereService } from '../../shared/services/opere.service';

export function getLastPostsStorage(
  opereService: OpereService,
  maxPosts: number,
): FeedPostOld {
  const lastPosts: FeedPost[] = opereService.lastPosts();
  const lastDatePosts: FeedPostOld = opereService.lastDatePosts();

  return {
    date: new Date(),
    feeds: [...lastDatePosts.feeds, ...lastPosts].slice(-maxPosts),
  };
}
