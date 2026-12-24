import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core';

export function providerIndyConfirm(
  options: ConfirmConfigOptions = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: CONFIRM_CONFIG,
      useValue: {
        ...DEFAULT_CONFIRM_CONFIG,
        ...options,
      },
    },
  ]);
}

export const CONFIRM_CONFIG = new InjectionToken<ConfirmConfig>(
  'CONFIRM_CONFIG',
  {
    providedIn: 'root',
    factory: () => DEFAULT_CONFIRM_CONFIG,
  },
);

const DEFAULT_CONFIRM_CONFIG: ConfirmConfig = {
  title: 'Conferma',
  message: 'Vuoi confermare l operazione?',
  buttonNo: 'No',
  buttonSi: 'Si',
};

export interface ConfirmConfig {
  title: string;
  message: string;
  buttonNo: string;
  buttonSi: string;
}

export type ConfirmConfigOptions = Partial<ConfirmConfig>;

export interface ConfirmParams extends ConfirmConfigOptions {
  confirmFunc?: () => void;
  notConfirmFunc?: () => void;
}
