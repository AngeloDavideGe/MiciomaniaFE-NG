import { Router } from '@angular/router';
import { iTab } from '../../../../../../library/interfaces/navbar.interface';
import {
  AzioniTabella,
  RecordColonne,
} from '../../../../../../library/interfaces/table.interface';
import { ILang } from '../../../../../core/interfaces/lang.interface';
import { Ruolo } from '../../../../../shared/enums/users.enum';
import { UserParams } from '../../../../../shared/interfaces/users.interface';
import { TabsRuoli } from '../models/ruoli.model';
import { IconFunction } from '../../../../../../library/functions/icons.function';
import { USER_ICONS } from '../../../../../../library/icons/users-icons.constant';

export function getRuoliTabs(lang: ILang['Ruoli']['Tabs']): iTab[] {
  return [
    {
      id: TabsRuoli.tutti,
      label: lang.TuttiGliUtenti,
      color: 'var(--primary-light)',
      icona: USER_ICONS.users,
    },
    {
      id: TabsRuoli.perRuolo,
      label: lang.PerRuolo,
      color: 'var(--primary-light)',
      icona: USER_ICONS.userCheck,
    },
  ];
}

export function getRuoliColum(
  lang: ILang['Ruoli'],
): Partial<RecordColonne<UserParams>> {
  return {
    id: {
      titolo: lang.Colonne.Id,
      sortCol: true,
    },
    nome: {
      titolo: lang.Colonne.Nome,
      sortCol: true,
    },
  };
}

export function getUsersByRole(
  roles: Ruolo[],
  users: UserParams[],
): Record<Ruolo, UserParams[]> {
  const grouped = {} as Record<Ruolo, UserParams[]>;

  for (const role of roles) {
    grouped[role] = [];
  }

  for (const user of users) {
    grouped[user.ruolo]?.push(user);
  }

  return grouped;
}

export function getBadgeRuoli(roles: Ruolo[]): Record<string, string> {
  const badge: Record<string, string> = {};

  roles.forEach((role, index) => {
    badge[role] = `badge-color-${index + 1}`;
  });

  return badge;
}

export function getAzioniRuoli(
  lang: ILang['Ruoli'],
  router: Router,
  eyeIcon: IconFunction,
): AzioniTabella<UserParams>[] {
  return [
    {
      icona: eyeIcon,
      titolo: lang.VisualizzaProfilo,
      azione: (elem: UserParams) => router.navigate(['auth/user/' + elem.id]),
    },
  ];
}

export function getAzioniEditRuolo(
  permesso: boolean,
  lang: ILang['Ruoli'],
  editIcon: IconFunction,
  editAzione: (elem: UserParams) => void,
): AzioniTabella<UserParams>[] {
  if (permesso) {
    return [
      {
        icona: editIcon,
        titolo: lang.ModificaRuolo,
        azione: (elem: UserParams) => editAzione(elem),
      },
    ];
  } else {
    return [];
  }
}
