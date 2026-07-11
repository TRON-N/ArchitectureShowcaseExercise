import { Component } from '@angular/core';
import { RoomInfoDisplay } from '../../components/room-info-display/room-info-display';
import { FloorPlanNavigation } from '../../components/floor-plan-navigation/floor-plan-navigation';
import { RoomSelectionPolygonInterface } from '../../models/room-selection-polygon.interface';
import { RoomInterface } from '../../models/room.interface';

@Component({
  selector: 'app-showcase-page',
  imports: [RoomInfoDisplay, FloorPlanNavigation],
  templateUrl: './showcase-page.html',
  styleUrl: './showcase-page.scss',
})
export class ShowcasePage {
  roomSelectionPolygonArray: RoomSelectionPolygonInterface[];
  roomArray: RoomInterface[];
  activeRoom: RoomInterface | undefined;

  constructor() {
    const floorPlanWidth = 800;
    const floorPlanHeight = 624;

    this.roomSelectionPolygonArray = [];
    this.roomSelectionPolygonArray.push({
      roomId: 'kitchen',
      points: [
        {
          sequence: 0,
          percentageX: (116 / floorPlanWidth) * 100,
          percentageY: (400 / floorPlanHeight) * 100,
        },
        {
          sequence: 1,
          percentageX: (223 / floorPlanWidth) * 100,
          percentageY: (400 / floorPlanHeight) * 100,
        },
        {
          sequence: 2,
          percentageX: (223 / floorPlanWidth) * 100,
          percentageY: (553 / floorPlanHeight) * 100,
        },
        {
          sequence: 3,
          percentageX: (197 / floorPlanWidth) * 100,
          percentageY: (553 / floorPlanHeight) * 100,
        },
        {
          sequence: 4,
          percentageX: (197 / floorPlanWidth) * 100,
          percentageY: (580 / floorPlanHeight) * 100,
        },
        {
          sequence: 5,
          percentageX: (76 / floorPlanWidth) * 100,
          percentageY: (580 / floorPlanHeight) * 100,
        },
        {
          sequence: 6,
          percentageX: (76 / floorPlanWidth) * 100,
          percentageY: (508 / floorPlanHeight) * 100,
        },
        {
          sequence: 7,
          percentageX: (116 / floorPlanWidth) * 100,
          percentageY: (508 / floorPlanHeight) * 100,
        },
      ],
    });

    this.roomArray = [];
    this.roomArray.push({
      id: 'kitchen',
      name: 'Kitchen',
      description: 'This is a nice kitchen, highly recommended for use in food preparation',
      imageArray: ['kitchen.jpg'],
    });
  }

  onRoomSelect(roomId: string) {
    this.activeRoom = this.roomArray.find((room) => (room.id === roomId));
  }
}
