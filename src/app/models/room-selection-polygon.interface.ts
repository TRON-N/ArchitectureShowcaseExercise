export interface RoomSelectionPolygonInterface {
  roomId: string;
  points: RoomSelectionPolygonPercentageCoordinate[];
}

export interface RoomSelectionPolygonPercentageCoordinate {
  
  /**
   * A number used to determine where this point would slot into a sequence
   * of other points. This is to enable consistent ordering of points.
   * @property {number}
   */
  sequence: number,

  /**
   * The percentage coordinate x value, derived by taking the actual pixel x value and 
   * dividing it by the total width of the floor plan image and multiplying by 100. 
   * This should always be a value between 0 and 100 inclusive.
   * @property {number}
   */
  percentageX: number,

  /**
   * The percentage coordinate y value, derived by taking the actual pixel y value and 
   * dividing it by the total height of the floor plan image and multiplying by 100.
   * This should always be a value between 0 and 100 inclusive.
   * @property {number}
   */
  percentageY: number
}