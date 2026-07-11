import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FloorPlanInterface } from '../../models/floor-plan.interface';
import { PercentageCoordinateInterface } from '../../models/percentage-coordinate.interface';
import { RoomInterface } from '../../models/room.interface';
import { RoomSelectionPolygonInterface } from '../../models/room-selection-polygon.interface';
import { calculatePercentage } from '../../utilities/calculate-percentage';

@Component({
  selector: 'app-floor-plan-navigation',
  imports: [],
  templateUrl: './floor-plan-navigation.html',
  styleUrl: './floor-plan-navigation.scss',
})
export class FloorPlanNavigation {
  @Input({ required: true }) floorPlan!: FloorPlanInterface;
  @Input({ required: true }) roomArray!: RoomInterface[];
  @Input() selectedRoomId: string | null = null;

  @Output() roomSelected = new EventEmitter<string>();

  get roomSelectionPolygonArray(): RoomSelectionPolygonInterface[] {
    return this.roomArray.map((room) => ({
      roomId: room.id,
      points: room.floorPlanAreaPixelCoordinateArray.map((pixel) => ({
        sequence: pixel.sequence,
        percentageX: calculatePercentage(pixel.pixelX, this.floorPlan.width),
        percentageY: calculatePercentage(pixel.pixelY, this.floorPlan.height),
      })),
    }));
  }

  onRoomClick(roomId: string): void {
    this.roomSelected.emit(roomId);
  }

  getPointsString(pointArray: PercentageCoordinateInterface[]): string {
    const orderedPoints = [...pointArray].sort(
      (leftPoint, rightPoint) => leftPoint.sequence - rightPoint.sequence,
    );

    // For every coordinate, except the last one, add a space after it to ensure a space separated
    // coordinate string in the form "x,y x,y x,y ..."
    return orderedPoints.map((point) => `${point.percentageX},${point.percentageY}`).join(' ');
  }
}
