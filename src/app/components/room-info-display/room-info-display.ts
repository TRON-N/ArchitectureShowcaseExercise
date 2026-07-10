import { Component, Input } from '@angular/core';
import { ImageCarousel } from '../image-carousel/image-carousel';

@Component({
  selector: 'app-room-info-display',
  imports: [ImageCarousel],
  templateUrl: './room-info-display.html',
  styleUrl: './room-info-display.scss',
})
export class RoomInfoDisplay {
  @Input({ required: true }) roomImageArray!: string[];
  @Input({ required: true }) roomDescription!: string;
  @Input({ required: true }) roomName!: string;
}
