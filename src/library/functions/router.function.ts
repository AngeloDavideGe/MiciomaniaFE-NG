import { toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  ParamMap,
  Router,
} from '@angular/router';
import {
  Observable,
  filter,
  startWith,
  map,
  tap,
  takeUntil,
  Subject,
} from 'rxjs';

export const isCurrentRouteSign = (params: RouterInput) =>
  toSignal(isCurrentRoute(params), {
    initialValue: params.router.url === params.eventName,
  });

export function isCurrentRoute(params: RouterInput): Observable<boolean> {
  return params.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
    startWith({ url: params.router.url }),
    map((event: { url: string }) =>
      params.mapFunc ? params.mapFunc(event) : event.url === params.eventName,
    ),
    tap((isCurrent: boolean) => params.tapFunc?.(isCurrent)),
  );
}

export function paraMapCustom(routeInput: RouteInput): void {
  routeInput.route.paramMap.pipe(takeUntil(routeInput.destroy)).subscribe({
    next: (params: ParamMap) =>
      routeInput.func(params.get(routeInput.nameParam) || ''),
  });
}

interface RouterInput {
  router: Router;
  eventName: string;
  mapFunc?: (event: { url: string }) => boolean;
  tapFunc?: (isCurrent: boolean) => void;
}

interface RouteInput {
  route: ActivatedRoute;
  nameParam: string;
  destroy: Subject<void>;
  func: (id: string) => void;
}
