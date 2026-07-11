import { PaymentTypeEnum } from '../enums/payment-type-enum';
import { FloorPlanInterface } from './floor-plan.interface';
import { RoomInterface } from './room.interface';

export interface PropertyInterface {
  title: string;
  address: string;
  price: number;
  paymentType: PaymentTypeEnum;
  description: string;
  imageArray: string[];
  roomArray: RoomInterface[];
  floorPlan: FloorPlanInterface;
}
