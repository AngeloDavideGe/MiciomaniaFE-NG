import { DOCUMENT } from '@angular/common';
import {
  ApplicationRef,
  ComponentRef,
  EnvironmentInjector,
  Injectable,
  OnDestroy,
  createComponent,
  inject,
  signal,
} from '@angular/core';
import { AudioTrack } from '../../interfaces/navbar.interface';
import { AudioComponent } from './audio.component';
import { INDY_CONFIG } from '../../providers/indy.provider';

@Injectable({
  providedIn: 'root',
})
export class AudioService implements OnDestroy {
  private readonly appRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly config = inject(INDY_CONFIG).audio;
  private readonly document = inject(DOCUMENT);

  private audio: HTMLAudioElement | null = null;
  private componentRef: ComponentRef<AudioComponent> | null = null;

  public songs = signal<AudioTrack[]>([]);
  public isPlaying = signal<boolean>(false);
  public currentTrack = signal<string | null>(null);
  public currentSong = signal<AudioTrack | null>(null);

  public nextSong(): void {
    const songs = this.songs();
    const currentIndex = this.getCurrentSongIndex(songs);
    if (songs.length < 2 || currentIndex < 0) return;

    this.playTrack(songs[(currentIndex + 1) % songs.length]);
  }

  public previousSong(): void {
    const songs = this.songs();
    const currentIndex = this.getCurrentSongIndex(songs);
    if (songs.length < 2 || currentIndex < 0) return;

    this.playTrack(songs[(currentIndex - 1 + songs.length) % songs.length]);
  }

  public playTrack(track: AudioTrack, endedCallback?: () => void) {
    this.stopTrack();

    const audio = new Audio(track.url);
    this.audio = audio;
    this.currentTrack.set(track.url);
    this.currentSong.set(track);
    this.isPlaying.set(true);

    audio.play().catch((error) => {
      console.error('Errore nella riproduzione:', error);
      if (this.audio !== audio) return;

      this.currentTrack.set(null);
      this.currentSong.set(null);
      this.isPlaying.set(false);
      this.audio = null;
      this.destroyComponent();
    });

    audio.onended = () => {
      if (this.audio !== audio) return;

      this.currentTrack.set(null);
      this.currentSong.set(null);
      this.isPlaying.set(false);
      this.audio = null;
      this.destroyComponent();
      endedCallback?.();
    };

    this.mountComponent();
  }

  public togglePlayback(): void {
    const audio = this.audio;
    if (!audio) return;

    if (this.isPlaying()) {
      audio.pause();
      this.isPlaying.set(false);
      return;
    }

    this.isPlaying.set(true);
    audio.play().catch((error) => {
      console.error('Errore nella riproduzione:', error);
      if (this.audio !== audio) return;

      this.currentTrack.set(null);
      this.currentSong.set(null);
      this.isPlaying.set(false);
      this.audio = null;
      this.destroyComponent();
    });
  }

  public stopTrack() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }

    this.currentTrack.set(null);
    this.currentSong.set(null);
    this.isPlaying.set(false);
    this.destroyComponent();
  }

  public ngOnDestroy(): void {
    this.stopTrack();
  }

  private getCurrentSongIndex(songs: AudioTrack[]): number {
    const currentSong = this.currentSong();
    return currentSong
      ? songs.findIndex((song) => song.url === currentSong.url)
      : -1;
  }

  private mountComponent(): void {
    if (this.componentRef) return;

    const componentRef = createComponent(AudioComponent, {
      environmentInjector: this.environmentInjector,
    });
    componentRef.setInput('bottomOffsetRem', this.config.bottomOffsetRem);
    this.componentRef = componentRef;
    this.appRef.attachView(componentRef.hostView);
    this.document.body.appendChild(componentRef.location.nativeElement);
  }

  private destroyComponent(): void {
    if (!this.componentRef) return;

    this.appRef.detachView(this.componentRef.hostView);
    this.componentRef.destroy();
    this.componentRef = null;
  }
}
