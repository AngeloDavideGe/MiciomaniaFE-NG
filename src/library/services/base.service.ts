import {
  HttpClient,
  HttpContext,
  HttpContextToken,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';

export abstract class BaseService {
  protected http = inject(HttpClient);

  private readonly baseUrl: string;
  private readonly getHeaders: () => HttpHeaders;

  constructor(config: BaseServiceConfig) {
    this.baseUrl = config.baseUrl;
    this.getHeaders = config.getHeaders ?? (() => new HttpHeaders());
  }

  protected getCustom<T>(url: string, input?: HttpBaseInput): Observable<T> {
    return this.withAuthorization(input, (headers: HttpHeaders) =>
      this.http.get<T>(`${this.baseUrl}${url}`, {
        headers: headers,
        params: input?.params,
        context: getContext(input?.contexts),
      }),
    );
  }

  protected postCustom<T>(url: string, input?: HttpBaseInput): Observable<T> {
    const body: any = input?.body || {};

    return this.withAuthorization(input, (headers: HttpHeaders) =>
      this.http.post<T>(`${this.baseUrl}${url}`, body, {
        headers: headers,
        context: getContext(input?.contexts),
      }),
    );
  }

  protected putCustom<T>(url: string, input?: HttpBaseInput): Observable<T> {
    const body: any = input?.body || {};

    return this.withAuthorization(input, (headers: HttpHeaders) =>
      this.http.put<T>(`${this.baseUrl}${url}`, body, {
        headers: headers,
        context: getContext(input?.contexts),
      }),
    );
  }

  protected deleteCustom<T>(url: string, input?: HttpBaseInput): Observable<T> {
    return this.withAuthorization(input, (headers: HttpHeaders) =>
      this.http.delete<T>(`${this.baseUrl}${url}`, {
        headers: headers,
        context: getContext(input?.contexts),
      }),
    );
  }

  private withAuthorization<T>(
    input: HttpBaseInput | undefined,
    request: (headers: HttpHeaders) => Observable<T>,
  ): Observable<T> {
    const headers: HttpHeaders = this.getHeaders();

    if (input?.requiresToken && !headers.has('Authorization')) {
      return throwError(
        () => 'Richiesta non inviata: token di autorizzazione mancante.',
      );
    }

    return request(headers);
  }
}

export interface BaseServiceConfig {
  baseUrl: string;
  getHeaders?: () => HttpHeaders;
}

function getContext(contexts: HttpContextInput[] = []): HttpContext {
  let context = new HttpContext();

  for (const item of contexts) {
    context = context.set(item.contextToken, item.value);
  }

  return context;
}

interface HttpBaseInput {
  body?: any;
  params?: HttpParams;
  contexts?: HttpContextInput[];
  requiresToken?: boolean;
}

interface HttpContextInput {
  contextToken: HttpContextToken<boolean>;
  value: boolean;
}
