import { PixelCoordinateInterface } from "./pixel-coordinate.interface";

export interface RoomInterface {
  id: string;
  name: string;
  description: string;
  imageArray: string[];
  floorPlanAreaPixelCoordinateArray: PixelCoordinateInterface[];
}