import { RecordColonne } from '../../../../../../library/interfaces/table.interface';
import { dateFormat } from '../../../../../../library/pipes/date-format.pipe';
import { Interazione } from '../../../../../shared/interfaces/opere.interface';

export function getInterazioniColumns(
  lang: any,
): Partial<RecordColonne<Interazione>> {
  return {
    id: {
      titolo: lang.Colonne.Id,
      sortCol: true,
    },
    user1: {
      titolo: lang.Colonne.Utente1,
      sortCol: true,
    },
    user2: {
      titolo: lang.Colonne.Utente2,
      sortCol: true,
    },
    conteggio: {
      titolo: lang.Colonne.Conteggio,
      sortCol: true,
    },
    ultimoInvio: {
      titolo: lang.Colonne.UltimoInvio,
      formatCell: (value: Date) => dateFormat(value, 'dd mmmm yyyy'),
    },
  };
}
