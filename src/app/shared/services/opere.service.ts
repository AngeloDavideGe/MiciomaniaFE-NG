import { HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { forkJoin, Observable, of } from 'rxjs';
import {
  Canzoni,
  CanzoniGet,
  Classifica,
  FeedPost,
  FeedPostOld,
  iManga,
  Interazione,
  MangaGet,
  OpereUtente,
} from '../interfaces/opere.interface';
import { User } from '../interfaces/users.interface';
import { BaseMicioService } from './base-micio.service';
import { getLastPostsFromStorage } from '../functions/users.handler';

@Injectable({
  providedIn: 'root',
})
export class OpereService extends BaseMicioService {
  public manga = signal<iManga | null>(null);
  public canzoni = signal<Canzoni[]>([]);
  public opereUtente = signal<OpereUtente | null>(null);
  public classifica = signal<Classifica | null>(null);
  public interazioni = signal<Interazione[]>([]);
  public interazioniUser = signal<Interazione[] | null>(null);
  public lastPosts = signal<FeedPost[]>([]);
  public lastDatePosts = signal<FeedPostOld>(getLastPostsFromStorage());

  public mangaLoaded: boolean = false;
  public canzoniLoaded: boolean = false;
  public classificaLoaded: boolean = false;
  public interazioniLoaded: boolean = false;
  public lastPostsLoaded: boolean = false;

  constructor() {
    super('CS');
  }

  getClassifica(): Observable<Classifica> {
    return this.getCustom<Classifica>('Squadre/get_squadre_e_giocatori');
  }

  getManga(currentUser: User | null): Observable<MangaGet> {
    return forkJoin({
      manga: this.getCustom<iManga>('Manga/get_all_manga'),
      opereUtente: this.getOpereUtente(currentUser),
    });
  }

  getAllCanzoni(currentUser: User | null): Observable<CanzoniGet> {
    return forkJoin({
      canzoni: this.getCustom<Canzoni[]>('Manga/get_all_canzoni'),
      opereUtente: this.getOpereUtente(currentUser),
    });
  }

  getAllInterazioni(): Observable<Interazione[]> {
    return this.getCustom<Interazione[]>('Interazioni/get_all_interazioni');
  }

  getAllInterazioniById(id: string): Observable<Interazione[]> {
    const interazioni: Interazione[] | null = this.interazioniUser();

    if (interazioni) {
      return of(interazioni);
    } else {
      return this.getCustom<Interazione[]>(
        'Interazioni/get_interazioni_by_id/' + id,
      );
    }
  }

  upsertInterazione(user1: string, user2: string): Observable<void> {
    return this.putCustom<void>('Interazioni/upsert_interazione', {
      body: { user1, user2 },
      requiresToken: true,
    });
  }

  getLastPosts(): Observable<FeedPost[]> {
    const params = new HttpParams()
      .set('maxElems', this.appConfig.config.maxElement.postVisible)
      .set('time', this.lastDatePosts().date.toISOString());

    return this.getCustom<FeedPost[]>('Posts/get_all_last_posts', { params });
  }

  private getOpereUtente(currentUser: User | null): Observable<OpereUtente> {
    if (!currentUser) {
      return of({
        mangaPreferito: null,
        mangaMicioPreferito: null,
        canzonimicio: null,
        mangaLeggendo: null,
        mangaMicioLeggendo: null,
      });
    }

    if (this.opereUtente()) {
      return of(this.opereUtente()!);
    } else {
      return this.getCustom<OpereUtente>(
        `Manga/get_manga_utente/${currentUser?.id}`,
        { requiresToken: true },
      );
    }
  }
}
