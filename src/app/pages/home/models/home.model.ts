import { Router } from '@angular/router';
import { IconFunction } from '../../../../library/functions/icons.function';
import { Permessi } from '../../../shared/enums/users.enum';

export const RecordNotifiche: Record<
  string,
  (router: Router, id: string, permessi: Record<Permessi, boolean>) => void
> = {
  LoginUtente: (router, id, permessi) => {
    router.navigate(['/auth/user/', id]);
  },

  CreazioneUtente: (router, id, permessi) => {
    router.navigate(['/auth/user/', id]);
  },

  AggiuntaTweet: (router, id, permessi) => {
    router.navigate(['/auth/user/', id]);
  },

  InterazioneUtente: (router, id, permessi) => {
    router.navigate(['/feature/classifica']);
  },

  ModificaRuoloUtente: (router, id, permessi) => {
    if (permessi[Permessi.visualizzaRuoliUtente]) {
      router.navigate(['/auth/ruoli']);
    }
  },

  AggiuntaManga: (router, id, permessi) => {
    if (permessi[Permessi.aggiungereManga]) {
      router.navigate(['/feature/manga']);
    }
  },

  AggiornamentoPunteggio: (router, id, permessi) => {
    if (permessi[Permessi.visualizzaClassifica]) {
      router.navigate(['/feature/classifica']);
    }
  },

  AggiornamentoMangaPreferiti: (router, id, permessi) => {
    if (permessi[Permessi.leggereManga]) {
      router.navigate(['/feature/manga']);
    }
  },
};

export interface UserReduced {
  nome: string;
  pic: string;
}

export interface HomeToggleIcons {
  account: IconFunction;
  profile: IconFunction;
  roles: IconFunction;
  cursor: IconFunction;
  eyedropper: IconFunction;
  feather: IconFunction;
  lightning: IconFunction;
  wand: IconFunction;
  screwdriver: IconFunction;
  cancel: IconFunction;
  globe: IconFunction;
  selectedLanguage: IconFunction;
  language: IconFunction;
  light: IconFunction;
  dark: IconFunction;
  auth: IconFunction;
  logout: IconFunction;
  login: IconFunction;
}
