import { HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { BaseService } from '../../../library/services/base.service';
import { environment } from '../../../environments/environment';
import { getSessionStorage } from '../../../library/functions/storage.function';
import { AppConfigService } from '../../core/api/appConfig.service';

export type MicioDatabase = 'CS' | 'PY' | 'DB2';

export abstract class BaseMicioService extends BaseService {
  protected readonly appConfig: AppConfigService;

  constructor(db: MicioDatabase) {
    const appConfig = inject(AppConfigService);

    super({
      baseUrl: environment.BE[db],
      getHeaders: () => getHeaders(),
    });

    this.appConfig = appConfig;
  }
}

function getHeaders(): HttpHeaders {
  const headers = new HttpHeaders();

  const token = getSessionStorage<string | null>(
    environment.LocalStorageKeys.AUTH_TOKEN,
    null,
  );

  return token ? headers.set('Authorization', `Bearer ${token}`) : headers;
}
