import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core';
import { INotificationType } from '../../interfaces/error.interface';

export function providerIndyNotifications(
  options: NotificationConfigOptions = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: NOTIFICATION_CONFIG,
      useValue: {
        defaultDuration:
          options.defaultDuration ??
          DEFAULT_NOTIFICATION_CONFIG.defaultDuration,
        titles: {
          ...DEFAULT_NOTIFICATION_CONFIG.titles,
          ...options.titles,
        },
        messages: {
          ...DEFAULT_NOTIFICATION_CONFIG.messages,
          ...options.messages,
        },
      },
    },
  ]);
}

export const NOTIFICATION_CONFIG = new InjectionToken<NotificationConfig>(
  'NOTIFICATION_CONFIG',
  {
    providedIn: 'root',
    factory: () => DEFAULT_NOTIFICATION_CONFIG,
  },
);

const DEFAULT_NOTIFICATION_CONFIG: NotificationConfig = {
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
};

export interface NotificationConfig {
  defaultDuration: number;
  titles: Record<INotificationType, string>;
  messages: Record<INotificationType, string>;
}

export interface NotificationConfigOptions {
  defaultDuration?: number;
  titles?: Partial<Record<INotificationType, string>>;
  messages?: Partial<Record<INotificationType, string>>;
}
