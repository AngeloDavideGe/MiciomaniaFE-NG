import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { getIconSafe } from '../../functions/icons.function';
import { MULTIMEDIA_ICONS } from '../../icons/multimedia-icons.constant';
import { AudioService } from './audio.service';

@Component({
  selector: 'app-audio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (audioService.currentSong(); as song) {
      <aside
        class="audio-player"
        aria-label="Lettore musicale"
        [style.bottom.rem]="bottomOffsetRem()"
      >
        <div class="track-details">
          <img class="track-cover" [src]="song.artwork" [alt]="song.title" />
          <div class="track-text">
            <strong>{{ song.title }}</strong>
            <span>{{ song.artist }}</span>
          </div>
        </div>

        <div class="player-controls">
          <button
            class="control-button"
            type="button"
            aria-label="Canzone precedente"
            [innerHTML]="previousIcon"
            (click)="audioService.previousSong()"
          ></button>
          <button
            class="control-button primary-control"
            type="button"
            [attr.aria-label]="
              audioService.isPlaying()
                ? 'Metti in pausa'
                : 'Riprendi la riproduzione'
            "
            (click)="audioService.togglePlayback()"
            [innerHTML]="
              audioService.isPlaying() ? pauseIcon : playIcon
            "
          ></button>
          <button
            class="control-button"
            type="button"
            aria-label="Canzone successiva"
            [innerHTML]="nextIcon"
            (click)="audioService.nextSong()"
          ></button>
          <button
            class="control-button"
            type="button"
            aria-label="Ferma la riproduzione"
            [innerHTML]="stopIcon"
            (click)="audioService.stopTrack()"
          ></button>
        </div>

        <div
          class="playback-state"
          [class.paused]="!audioService.isPlaying()"
          aria-hidden="true"
        >
          @for (bar of [1, 2, 3, 4, 5]; track bar) {
            <span></span>
          }
        </div>
      </aside>
    }
  `,
  styleUrl: './audio.component.scss',
})
export class AudioComponent {
  public readonly audioService = inject(AudioService);
  public readonly bottomOffsetRem = input<number>(0);
  public readonly playIcon: SafeHtml = getIconSafe(MULTIMEDIA_ICONS.play, {
    size: '1.15rem',
  });
  public readonly pauseIcon: SafeHtml = getIconSafe(MULTIMEDIA_ICONS.pause, {
    size: '1.15rem',
  });
  public readonly previousIcon: SafeHtml = getIconSafe(
    MULTIMEDIA_ICONS.skipBack,
    { size: '1.15rem' },
  );
  public readonly nextIcon: SafeHtml = getIconSafe(
    MULTIMEDIA_ICONS.skipForward,
    { size: '1.15rem' },
  );
  public readonly stopIcon: SafeHtml = getIconSafe(MULTIMEDIA_ICONS.stop, {
    size: '1.15rem',
  });
}
