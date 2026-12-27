import { INotificationType } from './error.interface';

export interface IndyProviderConfig {
  confirm: ConfirmConfig;
  audio: AudioConfig;
  notifiche: {
    defaultDuration: number;
    titles: Record<INotificationType, string>;
    messages: Record<INotificationType, string>;
  };
}

export interface IndyProviderOptions {
  confirm?: Partial<ConfirmConfig>;
  audio?: Partial<AudioConfig>;
  notifiche?: {
    defaultDuration?: number;
    titles?: Partial<Record<INotificationType, string>>;
    messages?: Partial<Record<INotificationType, string>>;
  };
}

export interface ConfirmConfig {
  title: string;
  message: string;
  buttonNo: string;
  buttonSi: string;
}

export interface AudioConfig {
  bottomOffsetRem: number;
}
