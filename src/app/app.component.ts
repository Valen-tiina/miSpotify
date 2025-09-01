import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'intro';
  protected readonly song = signal("Creepin")
  protected readonly singer = signal("The weeknd")
  protected readonly isPlaying = signal(true)
 audio = new Audio('assets/audio.mp3');

playSong() {
    if (this.isPlaying()) {
      this.audio.pause();
      this.isPlaying.set(false);
      console.log("sonando")
    } else {
      this.audio.play();
      this.isPlaying.set(true);
    }
  }
}