import { HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { getLocalStorage } from '../../../library/functions/storage.function';
import { LOADING_CONTEXT } from '../../../library/interceptors/loading.interceptor';
import { iProfilo } from '../../pages/auth/components/profilo/models/profilo.model';
import { Ruolo } from '../enums/users.enum';
import {
  CronUtenti,
  User,
  UserParams,
  UserToken,
} from '../interfaces/users.interface';
import { BaseMicioService } from './base-micio.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends BaseMicioService {
  private readonly keys = environment.LocalStorageKeys;

  public currentUser = signal<User | null>(
    getLocalStorage<User | null>(this.keys.CURRENT_USER, null),
  );
  public accountsUser = signal<User[]>(
    getLocalStorage<User[]>(this.keys.ACCOUNTS_USER, []),
  );

  public users = signal<UserParams[]>([]);
  public notifiche = signal<CronUtenti[]>([]);

  public usersCaricati: boolean = false;
  public notificheCaricate: boolean = false;
  public profiliCaricati: Record<string, iProfilo> = {};

  constructor() {
    super('CS');
  }

  getAllUsersHttp(spinner: boolean = false): Observable<UserParams[]> {
    return this.getCustom<UserParams[]>('Utenti/get_all_utenti', {
      contexts: [{ contextToken: LOADING_CONTEXT, value: spinner }],
    });
  }

  login(email: string, password: string): Observable<UserToken> {
    return this.postCustom<UserToken>('Utenti/login', {
      body: { email, password },
      contexts: [{ contextToken: LOADING_CONTEXT, value: true }],
    });
  }

  getProfiloById(id: string): Observable<iProfilo> {
    const params = new HttpParams()
      .set('idUtente', id)
      .set('maxElems', this.appConfig.config.maxElement.postVisible);

    return this.getCustom<iProfilo>('Posts/get_profilo', {
      params: params,
      contexts: [{ contextToken: LOADING_CONTEXT, value: true }],
    });
  }

  getNotifiche(): Observable<CronUtenti[]> {
    if (!this.currentUser()) {
      return of([]);
    }

    const params = new HttpParams().set(
      'maxElems',
      this.appConfig.config.maxElement.notifiche,
    );

    return this.getCustom<CronUtenti[]>('/Crono/get_notifiche', {
      params: params,
    });
  }

  postUser(
    nome: string,
    username: string,
    email: string,
    password: string,
  ): Observable<void> {
    const body = {
      nome: nome,
      username: username.trim(),
      email: email,
      password: password,
    };

    return this.postCustom<void>('Utenti/post_utente', {
      body: body,
      contexts: [{ contextToken: LOADING_CONTEXT, value: true }],
    });
  }

  updateUser(
    user: User,
    valueContext: boolean,
    passwordChange?: { password: string; newPassword: string },
  ): Observable<any> {
    const getCompleanno: Function = (data: Date) => {
      const date = new Date(data);

      return `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    };

    const body: User & { password?: string; newPassword?: string } = {
      ...user,
      profile: { ...user.profile },
      ...passwordChange,
    };

    if (user.profile.compleanno) {
      body.profile.compleanno = getCompleanno(user.profile.compleanno);
    }

    return this.putCustom<any>(`Utenti/update_utente/${user.id}`, {
      body: body,
      requiresToken: true,
      contexts: [{ contextToken: LOADING_CONTEXT, value: valueContext }],
    });
  }

  updateRuoloUtente(id: string, ruolo: Ruolo): Observable<void> {
    const body = {
      ruolo: ruolo,
    };

    return this.putCustom<void>(`Utenti/update_ruolo_admin/${id}`, {
      body: body,
      requiresToken: true,
      contexts: [{ contextToken: LOADING_CONTEXT, value: true }],
    });
  }
}
