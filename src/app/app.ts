import { Component, signal } from '@angular/core';
import { ShowcasePage } from "./pages/showcase-page/showcase-page";

@Component({
  selector: 'app-root',
  imports: [ShowcasePage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('architecture-showcase-exercise');
}
