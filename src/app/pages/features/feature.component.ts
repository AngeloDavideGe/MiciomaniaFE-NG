import { Component, inject, OnInit, Signal, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { BottomNavbarComponent } from '../../../library/components/navbar-bottom/bottom-navbar-indy.component';
import { isCurrentRouteSign } from '../../../library/functions/router.function';
import { AppConfigService } from '../../core/api/appConfig.service';
import { NavbarMicioComponent } from '../../shared/components/navbar-micio/navbar-micio.component';
import { loadAllUsers } from '../../shared/functions/users.handler';
import { AuthService } from '../../shared/services/auth.service';
import { getBottomNavItems } from './functions/feature.function';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [NavbarMicioComponent, BottomNavbarComponent, RouterOutlet],
  template: `
    @if (!isFeature()) {
      <app-navbar-micio />

      <section class="router-section">
        <router-outlet />
      </section>

      <app-bottom-navbar-indy
        [pulsanti]="pulsantiBottombar"
        [selectPulsante]="initialPulsante()"
      />
    }
  `,
  styles: `
    .router-section {
      padding-top: 4rem;
      padding-bottom: 6rem;
    }
  `,
})
export class FeatureComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly appConfig = inject(AppConfigService);

  public readonly lang = this.appConfig.lang.Feature;
  public readonly pulsantiBottombar = getBottomNavItems(
    this.router,
    this.lang.Navbar,
    this.authService.currentUser(),
  );

  public initialPulsante = signal<string>('feed');

  public isFeature: Signal<boolean> = isCurrentRouteSign({
    router: this.router,
    eventName: '/feature',
    mapFunc: (event: { url: string }) => {
      const cond: boolean = event.url == '/feature';

      if (cond) {
        this.router.navigate(['feature/feed']);
        this.initialPulsante.set('feed');
      } else {
        this.initialPulsante.set(event.url.split('/')[2]);
      }

      return cond;
    },
  });

  ngOnInit(): void {
    loadAllUsers(this.authService);
  }
}
