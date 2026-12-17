import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  debounceTime,
  filter,
  finalize,
  firstValueFrom,
  map,
  MonoTypeOperatorFunction,
  Observable,
  of,
  Subject,
  Subscription,
  switchMap,
  take,
  takeUntil,
  takeWhile
} from 'rxjs';

export function handlerFunc<T, S = T, M = S>(
  params: HandlerInterface<T, S, M>,
): Subscription {
  if (params.skipCall) {
    params.elseCall?.();
    return new Subscription();
  }

  return callHttpFunc(params).subscribe({
    next: (value: M) => params.nextCall?.(value),
    error: (error: Error) => params.errorCall?.(error),
    complete: () => params.completeCall?.(),
  });
}

export async function handlerFuncAsync<T, S = T, M = S>(
  params: HandlerInterface<T, S, M>,
): Promise<void> {
  if (params.skipCall) {
    params.elseCall?.();
    return Promise.resolve();
  }

  try {
    const result: M = await firstValueFrom<M>(callHttpFunc(params));
    params.nextCall?.(result);
  } catch (error: unknown) {
    params.errorCall?.();
    throw error;
  } finally {
    params.completeCall?.();
  }
}

export function callHttpFunc<T, S = T, M = S>(
  params: HandlerInterface<T, S, M>,
): Observable<M> {
  return params.callHttp().pipe(
    debounceTime(params.debounce || 0),
    filter((value: T) =>
      params.filterPredicate ? params.filterPredicate(value) : true,
    ),
    getTakeFunc(
      params.numTake,
      params.destroy$,
      params.destroyRef,
      params.takeWhilePredicate,
    ),
    switchMap(
      (value: T): Observable<S> =>
        params.switchMapCall
          ? params.switchMapCall(value)
          : of(value as unknown as S),
    ),
    map(
      (value: S): M =>
        params.mapCall ? params.mapCall(value) : (value as unknown as M),
    ),
    finalize(() => params.finalizeCall?.()),
  );
}

function getTakeFunc<T>(
  numTake?: number,
  destroy$?: Subject<void>,
  destroyRef?: DestroyRef,
  takeWhilePredicate?: (value: T) => boolean,
): MonoTypeOperatorFunction<T> {
  if (destroy$) {
    return takeUntil(destroy$);
  }

  if (destroyRef) {
    return takeUntilDestroyed(destroyRef);
  }

  if (takeWhilePredicate) {
    return takeWhile(takeWhilePredicate);
  }

  return take(numTake || 1);
}

interface HandlerInterface<T, S = T, M = S> {
  debounce?: number;
  numTake?: number;
  skipCall?: boolean;
  destroy$?: Subject<void>;
  destroyRef?: DestroyRef;
  callHttp: () => Observable<T>;
  filterPredicate?: (value: T) => boolean;
  switchMapCall?: (value: T) => Observable<S>;
  mapCall?: (value: S) => M;
  finalizeCall?: () => void;
  nextCall?: (value: M) => void;
  errorCall?: (error?: Error) => void;
  completeCall?: () => void;
  elseCall?: () => void;
  takeWhilePredicate?: (value: T) => boolean;
}
