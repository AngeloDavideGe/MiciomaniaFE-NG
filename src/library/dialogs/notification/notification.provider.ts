import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core';
import { INotificationType } from '../../interfaces/error.interface';

export function provideLibraryNotifications(
  options: LibraryNotificationConfigOptions = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: LIBRARY_NOTIFICATION_CONFIG,
      useValue: {
        defaultDuration:
          options.defaultDuration ??
          DEFAULT_LIBRARY_NOTIFICATION_CONFIG.defaultDuration,
        titles: {
          ...DEFAULT_LIBRARY_NOTIFICATION_CONFIG.titles,
          ...options.titles,
        },
        messages: {
          ...DEFAULT_LIBRARY_NOTIFICATION_CONFIG.messages,
          ...options.messages,
        },
      },
    },
  ]);
}

export const LIBRARY_NOTIFICATION_CONFIG =
  new InjectionToken<LibraryNotificationConfig>('LIBRARY_NOTIFICATION_CONFIG', {
    providedIn: 'root',
    factory: () => DEFAULT_LIBRARY_NOTIFICATION_CONFIG,
  });

const DEFAULT_LIBRARY_NOTIFICATION_CONFIG: LibraryNotificationConfig = {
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

export interface LibraryNotificationConfig {
  defaultDuration: number;
  titles: Record<INotificationType, string>;
  messages: Record<INotificationType, string>;
}

export interface LibraryNotificationConfigOptions {
  defaultDuration?: number;
  titles?: Partial<Record<INotificationType, string>>;
  messages?: Partial<Record<INotificationType, string>>;
}
