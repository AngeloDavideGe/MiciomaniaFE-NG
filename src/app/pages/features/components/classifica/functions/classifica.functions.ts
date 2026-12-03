import { iTab } from '../../../../../../library/interfaces/navbar.interface';
import { DATA_ICONS } from '../../../../../../library/icons/data-icons.constant';
import { USER_ICONS } from '../../../../../../library/icons/users-icons.constant';
import {
  SvgBar,
  SvgCircle,
} from '../../../../../../library/interfaces/svg.interface';
import { RecordColonne } from '../../../../../../library/interfaces/table.interface';
import { ILang } from '../../../../../core/interfaces/lang.interface';
import {
  Giocatore,
  Squadra,
} from '../../../../../shared/interfaces/opere.interface';
import { TabsClassifica } from '../models/classifica.model';

export function getClassificaTabs(lang: ILang['Classifica']['Tabs']): iTab[] {
  return [
    {
      id: TabsClassifica.giocatori,
      label: lang.Giocatori,
      color: 'var(--primary-light)',
      icona: USER_ICONS.user,
    },
    {
      id: TabsClassifica.squadre,
      label: lang.Squadre,
      color: 'var(--primary-light)',
      icona: USER_ICONS.users,
    },
    {
      id: TabsClassifica.grafico,
      label: lang.Grafico,
      color: 'var(--primary-light)',
      icona: DATA_ICONS.chartBar,
    },
  ];
}

export function getBadgeTable(): Record<string, string> {
  return {
    '#1': 'badge-color-1',
    '#2': 'badge-color-2',
    '#3': 'badge-color-3',
    '#4': 'badge-color-4',
    '#5': 'badge-color-5',
  };
}

export function getColonneTabellaGiocatori(
  lang: ILang['Classifica']['Colonne'],
): Partial<RecordColonne<Giocatore>> {
  return {
    posizione: {
      titolo: lang.Posizione,
      sortCol: false,
    },
    idUtente: {
      titolo: lang.Nome,
      sortCol: true,
    },
    squadra: {
      titolo: lang.Squadra,
      sortCol: true,
    },
    punteggio: {
      titolo: lang.Punti,
      sortCol: true,
    },
  };
}

export function getColonneTabellaSquadre(
  lang: ILang['Classifica']['Colonne'],
): Partial<RecordColonne<Squadra>> {
  return {
    posizione: {
      titolo: lang.Posizione,
      sortCol: false,
    },
    nome: {
      titolo: lang.Nome,
      sortCol: true,
    },
    punteggio: {
      titolo: lang.Punti,
      sortCol: true,
    },
  };
}

export function opzioniGraficoClassifica(): SvgBar {
  return {
    larghezzaMassima: 660,
    altezzaBarra: 42,
    spazio: 14,
    margine: 20,
  };
}

export function opzioniGraficoGiocatori(): SvgCircle {
  return {
    centro: 165,
    raggio: 150,
  };
}
