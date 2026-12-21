import { environment } from '../../../environments/environment';
import { handlerFunc } from '../../../library/functions/handler.function';
import { getLocalStorage } from '../../../library/functions/storage.function';
import { FeedPostOld } from '../interfaces/opere.interface';
import { UserParams } from '../interfaces/users.interface';
import { AuthService } from '../services/auth.service';

export function loadAllUsers(
  authService: AuthService,
  spinner: boolean = false,
): void {
  handlerFunc<UserParams[]>({
    skipCall: authService.usersCaricati,
    callHttp: () => authService.getAllUsersHttp(spinner),
    nextCall: (data: UserParams[]) => authService.users.set(data),
    errorCall: () => (authService.usersCaricati = false),
  });

  authService.usersCaricati = true;
}

export function getLastPostsFromStorage(): FeedPostOld {
  const defaultDate = new Date();
  defaultDate.setFullYear(defaultDate.getFullYear() - 1);

  const stored = getLocalStorage<Partial<FeedPostOld> | null>(
    environment.LocalStorageKeys.DATE_POSTS,
    null,
  );
  const storedDate = stored?.date ? new Date(String(stored.date)) : defaultDate;

  return {
    date: Number.isNaN(storedDate.getTime()) ? defaultDate : storedDate,
    feeds: Array.isArray(stored?.feeds) ? stored.feeds : [],
  };
}
