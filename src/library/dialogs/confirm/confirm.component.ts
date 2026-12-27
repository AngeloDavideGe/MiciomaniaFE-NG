import { Component, model } from '@angular/core';
import { Subject } from 'rxjs';
import { ModalIndyComponent } from '../../components/modal/modal-indy.component';
import { ConfirmConfig } from '../../interfaces/provider.interface';

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [ModalIndyComponent],
  template: `
    @let param = params();

    <app-modal-indy
      [title]="param.title"
      [subtitle]="param.message"
      [width]="'sm'"
      [showFooter]="true"
      [showBody]="false"
      [secondaryButtonText]="param.buttonNo"
      [primaryButtonText]="param.buttonSi"
      (close)="onClose(false)"
      (primaryAction)="onClose(true)"
      (secondaryAction)="onClose(false)"
    ></app-modal-indy>
  `,
})
export class ConfirmComponent {
  private resultSubject = new Subject<boolean>();
  public params = model.required<ConfirmConfig>();

  getResultObservable() {
    return this.resultSubject.asObservable();
  }

  onClose(result: boolean): void {
    this.resultSubject.next(result);
    this.resultSubject.complete();
  }
}
