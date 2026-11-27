import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { isCurrentRoute } from '../../../library/functions/router.function';
import { NavbarMicioComponent } from '../../shared/components/navbar-micio/navbar-micio.component';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterOutlet, AsyncPipe, NavbarMicioComponent],
  template: `
    @if (isAuth$ | async) {
      @if (viewNavbar()) {
        <app-navbar-micio />
        <div class="u-pt-5"></div>
        <div class="u-pt-3"></div>
      }
      <router-outlet />
    }
  `,
})
export class AuthComponent {
  private readonly router = inject(Router);
  private readonly noNavbar: Record<string, boolean> = {
    '/auth/login': true,
    '/auth/register': true,
  };

  public viewNavbar = signal<boolean>(false);

  public isAuth$: Observable<boolean> = isCurrentRoute({
    router: this.router,
    eventName: '/auth',
    mapFunc: (event) => {
      console.log();
      if (event.url == '/auth') {
        this.router.navigate(['/home']);
        return false;
      } else {
        this.viewNavbar.set(!this.noNavbar[event.url]);
        return true;
      }
    },
  });
}
