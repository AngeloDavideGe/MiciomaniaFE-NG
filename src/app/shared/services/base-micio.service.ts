import { HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseService } from '../../../library/services/base.service';
import { AppConfigService } from '../../core/api/appConfig.service';

export type MicioDatabase = 'CS' | 'PY' | 'DB2';

export abstract class BaseMicioService extends BaseService {
  protected readonly appConfig: AppConfigService;

  constructor(db: MicioDatabase) {
    const appConfig = inject(AppConfigService);

    super({
      baseUrl: environment.BE[db],
      getHeaders: () => getHeaders(appConfig),
    });

    this.appConfig = appConfig;
  }
}

function getHeaders(appConfig: AppConfigService): HttpHeaders {
  const headers = new HttpHeaders();
  const token: string | null = appConfig.token();

  return token ? headers.set('Authorization', `Bearer ${token}`) : headers;
}
