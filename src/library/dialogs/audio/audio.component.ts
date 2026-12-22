import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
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
            class="control-button primary-control"
            type="button"
            [attr.aria-label]="
              audioService.isPlaying()
                ? 'Metti in pausa'
                : 'Riprendi la riproduzione'
            "
            (click)="audioService.togglePlayback()"
          >
            @if (audioService.isPlaying()) {
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4h4v16H7zM15 4h4v16h-4z" />
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 5 12 7-12 7z" />
              </svg>
            }
          </button>
          <button
            class="control-button"
            type="button"
            aria-label="Ferma la riproduzione"
            (click)="audioService.stopTrack()"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5h14v14H5z" />
            </svg>
          </button>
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
}
