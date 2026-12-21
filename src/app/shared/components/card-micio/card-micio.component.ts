import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  TemplateRef,
} from '@angular/core';
import { FeedPost } from '../../interfaces/opere.interface';
import { DateFormatPipe } from '../../../../library/pipes/date-format.pipe';

@Component({
  selector: 'app-card-micio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, DateFormatPipe],
  templateUrl: './card-micio.component.html',
  styleUrl: './card-micio.component.scss',
})
export class CardMicioComponent {
  public element = input.required<FeedPost>();
  public lunghezzaCard = input<string>('20rem');
  public borderRadiusCard = input<string>('1rem');
  public defaultPic = input<string>('');
  public templateCardCustom = input<TemplateRef<any> | null>(null);
}
