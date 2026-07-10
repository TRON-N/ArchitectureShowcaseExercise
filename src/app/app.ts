import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RoomInfoDisplay } from "./components/room-info-display/room-info-display";
import { FloorPlanNavigation } from "./components/floor-plan-navigation/floor-plan-navigation";
import { ShowcasePage } from "./pages/showcase-page/showcase-page";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RoomInfoDisplay, FloorPlanNavigation, ShowcasePage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('architecture-showcase-exercise');
}
