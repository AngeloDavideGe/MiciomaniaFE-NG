import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core';
import { deepMerge } from '../functions/confronto.function';
import {
  IndyProviderConfig,
  IndyProviderOptions,
} from '../interfaces/provider.interface';

export function providerIndy(
  options: IndyProviderOptions = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: INDY_CONFIG,
      useValue: deepMerge(
        DEFAULT_INDY_CONFIG,
        options,
      ) satisfies IndyProviderConfig,
    },
  ]);
}

export const INDY_CONFIG = new InjectionToken<IndyProviderConfig>(
  'INDY_CONFIG',
  {
    providedIn: 'root',
    factory: () => DEFAULT_INDY_CONFIG,
  },
);

const DEFAULT_INDY_CONFIG: IndyProviderConfig = Object.freeze({
  confirm: {
    title: 'Conferma',
    message: 'Vuoi confermare l operazione?',
    buttonNo: 'No',
    buttonSi: 'Si',
  },
  audio: {
    bottomOffsetRem: 1,
  },
  notifiche: {
    defaultDuration: 5000,
    titles: {
      success: 'Successo',
      error: 'Errore',
      warning: 'Attenzione',
      info: 'Informazione',
    },
    messages: {
      success: 'Operazione avvenuta con successo',
      error: 'Errore durante l operazione',
      warning: 'Attenzione questa operazione potrebbe avere rischi',
      info: 'Informazione da definire',
    },
  },
});
