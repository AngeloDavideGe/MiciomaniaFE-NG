import { Component, inject, Signal, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { isCurrentRouteSign } from '../../../library/functions/router.function';
import { NavbarMicioComponent } from '../../shared/components/navbar-micio/navbar-micio.component';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterOutlet, NavbarMicioComponent],
  template: `
    @if (isAuth()) {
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

  public isAuth: Signal<boolean> = isCurrentRouteSign({
    router: this.router,
    eventName: '/auth',
    mapFunc: (event: { url: string }) => {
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
