import { Injectable, signal } from '@angular/core';
import { AudioTrack } from '../../interfaces/navbar.interface';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audio: HTMLAudioElement | null = null;

  public currentTrack = signal<string | null>(null);
  public currentSong = signal<AudioTrack | null>(null);
  public isPlaying = signal<boolean>(false);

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
    });

    audio.onended = () => {
      if (this.audio !== audio) return;

      this.currentTrack.set(null);
      this.currentSong.set(null);
      this.isPlaying.set(false);
      this.audio = null;
      endedCallback?.();
    };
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
  }
}
