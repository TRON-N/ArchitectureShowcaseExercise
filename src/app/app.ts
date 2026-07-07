import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RoomInfoDisplay } from "./components/room-info-display/room-info-display";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RoomInfoDisplay],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('architecture-showcase-exercise');
}
