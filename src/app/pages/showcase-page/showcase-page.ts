import { Component, inject, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { RoomInfoDisplay } from '../../components/room-info-display/room-info-display';
import { FloorPlanNavigation } from '../../components/floor-plan-navigation/floor-plan-navigation';
import { RoomSelectionPolygonInterface } from '../../models/room-selection-polygon.interface';
import { RoomInterface } from '../../models/room.interface';
import { PropertyOverviewDisplay } from '../../components/property-overview-display/property-overview-display';
import { PropertyInterface } from '../../models/property.interface';
import { PaymentTypeEnum } from '../../enums/payment-type-enum';
import { RoomNavigationList } from '../../components/room-navigation-list/room-navigation-list';
import { take } from 'rxjs';

@Component({
  selector: 'app-showcase-page',
  imports: [RoomInfoDisplay, FloorPlanNavigation, PropertyOverviewDisplay, RoomNavigationList],
  templateUrl: './showcase-page.html',
  styleUrl: './showcase-page.scss',
})
export class ShowcasePage {
  private readonly modalService = inject(NgbModal);
  private readonly roomModal = viewChild.required<TemplateRef<unknown>>('roomModal');

  roomSelectionPolygonArray: RoomSelectionPolygonInterface[];
  roomArray: RoomInterface[];
  activeRoom: RoomInterface | undefined;
  propertyToShowcase: PropertyInterface;

  constructor() {
    const floorPlanWidth = 800;
    const floorPlanHeight = 624;

    this.roomArray = [];
    this.roomArray.push({
      id: 'kitchen',
      name: 'Kitchen',
      description: 'This is a nice kitchen, highly recommended for use in food preparation',
      imageArray: ['kitchen.jpg'],
    });

    this.propertyToShowcase = {
      title: '1 Bedroom Apartment in Leeuwarden',
      address: 'Nijlânsdyk 73-Nijlânstate, 8931 EP Leeuwarden, Netherlands',
      description:
        'Do you want to live independently for as long as possible, with maximum control over your life? And do you want to fully enjoy meeting your children, grandchildren, friends and like-minded people? Then Nijlânstate is the ideal next step for you.',
      price: 600,
      paymentType: PaymentTypeEnum.MONTHLY_RENTAL,
      roomArray: this.roomArray,
      imageArray: [
        'buildingFront.jpg',
        'balcony-2.jpg',
        'bathroom.jpg',
        'bedroom.jpg',
        'kitchen.jpg',
        'entrance.jpg',
        'utilityCloset.jpg',
      ],
    };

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
  }

  onRoomSelect(roomId: string): void {
    this.activeRoom = this.roomArray.find((room) => room.id === roomId);

    if (!this.activeRoom) {
      return;
    }

    if (!this.modalService.hasOpenModals()) {
      const openModal = this.modalService.open(this.roomModal(), {
        size: 'lg',
        centered: true,
        scrollable: true,
        fullscreen: 'md',
        ariaLabelledBy: 'room-modal-title',
        animation: false,
      });

      openModal.hidden.pipe(take(1)).subscribe((_) => {
        this.activeRoom = undefined;
      });
    }
  }
}
