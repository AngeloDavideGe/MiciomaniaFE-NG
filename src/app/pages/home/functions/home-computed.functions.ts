import { Router } from '@angular/router';
import {
  ToggleProps,
  ToggleStyles,
} from '../../../../library/interfaces/toggle.interface';
import { ILang } from '../../../core/interfaces/lang.interface';
import {
  CronUtenti,
  User,
  UserParams,
} from '../../../shared/interfaces/users.interface';
import { RecordNotifiche, UserReduced } from '../models/home.model';

export function accountToggleComputed(
  user: User | null,
  accounts: User[],
  lingua: ILang['Home'],
  pic: string,
  selectAccount: (account: User) => void,
): ToggleProps[] {
  return [
    {
      titolo: lingua.AccountMenuTitolo,
      menuElementi: accounts.map((account: User) => ({
        testo: account.credenziali.nome,
        sottotitolo: account.id,
        selezionato: account.id === user?.id,
        image: account?.credenziali?.profilePic || pic,
        condition: true,
        azione: () => selectAccount(account),
      })),
    },
  ];
}

export function notificheToggleComputed(
  notifiche: CronUtenti[],
  usersPic: Record<string, UserReduced> | null,
  pic: string,
  router: Router,
  permessi: Record<string, boolean>,
): ToggleProps[] {
  if (notifiche.length == 0 || !usersPic) {
    return [];
  }

  const toggle: ToggleProps = {
    titolo: '',
    menuElementi: notifiche.map((x: CronUtenti) => ({
      azione: () => RecordNotifiche[x.sezione]?.(router, x.idUtente, permessi),
      testo: x.idUtente + ': ' + x.azione,
      condition: true,
      image: usersPic[x.idUtente]?.pic || pic,
    })),
  };

  return [toggle];
}

export function toggleStylesNotificheComputed(isMobile: boolean): ToggleStyles {
  return isMobile
    ? { width: '100%', height: '100vh' }
    : {
        width: 'min(22rem, calc(100vw - 2rem))',
        height: 'min(32rem, calc(100vh - 5rem))',
      };
}

export function usersPicComputed(
  users: UserParams[],
  pic: string,
): Record<string, UserReduced> | null {
  if (users.length == 0) {
    return null;
  }

  return users.reduce(
    (record, utente) => {
      record[utente.id] = {
        nome: utente.nome,
        pic: utente.profilePic || pic,
      };

      return record;
    },
    {} as Record<string, UserReduced>,
  );
}

export function userPicComputed(user: User | null, pic: string): string {
  if (!user || !user.credenziali || !user.credenziali.profilePic) {
    return pic;
  } else {
    return user.credenziali.profilePic;
  }
}
