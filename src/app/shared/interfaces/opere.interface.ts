import type { IconFunction } from '../../../library/functions/icons.function';

export interface MangaGet {
  manga: iManga;
  opereUtente: OpereUtente;
}

export interface CanzoniGet {
  canzoni: Canzoni[];
  opereUtente: OpereUtente;
}

export interface iManga {
  listaManga: Manga[];
  micioManga: Manga[];
}

export interface Canzoni {
  id: number;
  nome: string;
  autore: string;
  genere: string;
  copertina: string;
  path: string;
}

export interface Manga extends Canzoni {
  completato: boolean;
  capitoli: number;
}

export interface OpereUtente {
  mangaPreferito: string | null;
  mangaMicioPreferito: string | null;
  canzonimicio: string | null;
  mangaLeggendo: string | null;
  mangaMicioLeggendo: string | null;
}

export interface OpereToolbar {
  icon: IconFunction;
  value: number;
  title: string;
}

export interface Classifica {
  squadre: Squadra[];
  giocatori: Giocatore[];
}

export interface Squadra {
  nome: string;
  punteggio: number;
  descrizione: string;
  colore: string;
  posizione: string;
}

export interface Giocatore {
  idUtente: string;
  punteggio: number;
  squadra: string;
  posizione: string;
}

export interface Interazione {
  id: number;
  user1: string;
  user2: string;
  conteggio: number;
  ultimoInvio: Date;
}

export interface FeedPost {
  id: number;
  dataCreazione: Date;
  testo: string;
  idUtente: string;
  immaginePost: string;
  userProfilePic: string;
  userName: string;
}

export interface FeedPostOld {
  date: Date;
  feeds: FeedPost[];
}
