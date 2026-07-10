import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  RoomSelectionPolygonInterface,
  RoomSelectionPolygonPercentageCoordinate,
} from '../../models/room-selection-polygon.interface';
import { right } from '@popperjs/core';

@Component({
  selector: 'app-floor-plan-navigation',
  imports: [],
  templateUrl: './floor-plan-navigation.html',
  styleUrl: './floor-plan-navigation.scss',
})
export class FloorPlanNavigation {
  @Input({ required: true }) floorPlanImage!: string;
  @Input({ required: true }) roomSelectionPolygonArray!: RoomSelectionPolygonInterface[];
  @Input() selectedRoomId: string | null = null;

  @Output() roomSelected = new EventEmitter<string>();

  onRoomClick(roomId: string): void {
    this.roomSelected.emit(roomId);
  }

  getPointsString(pointArray: RoomSelectionPolygonPercentageCoordinate[]): string {
    pointArray.sort((leftPoint, rightPoint) => leftPoint.sequence - rightPoint.sequence);
    let pointString = '';
    for (const point of pointArray) {
      pointString += `${point.percentageX},${point.percentageY}`;
      // For every coordinate, except the last one, add a space after it to ensure a space separated 
      // coordinate string in the form "x,y x,y x,y ..."
      if (pointArray.indexOf(point) < pointArray.length - 1) {
        pointString += ' ';
      }
    }
    return pointString;
  }
}
