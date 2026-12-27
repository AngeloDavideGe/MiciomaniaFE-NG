import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
} from '@angular/core';
import { Observable } from 'rxjs';
import { callHttpFunc, handlerFunc } from '../../functions/handler.function';
import { ConfirmComponent } from './confirm.component';
import { ConfirmConfig } from '../../interfaces/provider.interface';
import { INDY_CONFIG } from '../../providers/indy.provider';

@Injectable({
  providedIn: 'root',
})
export class ConfirmService {
  private readonly appRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly config = inject(INDY_CONFIG).confirm;

  private confirmComponentRef: ComponentRef<ConfirmComponent> | null = null;

  public confirmCustom(params: ConfirmParams): void {
    handlerFunc<boolean>({
      callHttp: () => this.confirm(params),
      nextCall: (result: boolean) => {
        if (result) {
          params.confirmFunc?.();
        } else {
          params.notConfirmFunc?.();
        }
      },
    });
  }

  private confirm(confirmParams: Partial<ConfirmConfig>): Observable<boolean> {
    if (this.confirmComponentRef) {
      this.destroyConfirmComponent();
    }

    const params: ConfirmConfig = {
      title: confirmParams.title ?? this.config.title,
      message: confirmParams.message ?? this.config.message,
      buttonNo: confirmParams.buttonNo ?? this.config.buttonNo,
      buttonSi: confirmParams.buttonSi ?? this.config.buttonSi,
    };

    const componentRef = createComponent(ConfirmComponent, {
      environmentInjector: this.environmentInjector,
    });

    this.confirmComponentRef = componentRef;
    componentRef.instance.params.set(params);
    this.appRef.attachView(componentRef.hostView);
    document.body.appendChild(componentRef.location.nativeElement);

    return callHttpFunc<boolean>({
      callHttp: () => componentRef.instance.getResultObservable(),
      finalizeCall: () => this.destroyConfirmComponent(),
    });
  }

  private destroyConfirmComponent(): void {
    if (this.confirmComponentRef) {
      this.appRef.detachView(this.confirmComponentRef.hostView);
      this.confirmComponentRef.destroy();
      this.confirmComponentRef = null;
    }
  }
}

export interface ConfirmParams extends Partial<ConfirmConfig> {
  confirmFunc?: () => void;
  notConfirmFunc?: () => void;
}
