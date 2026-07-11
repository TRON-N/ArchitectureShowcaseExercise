import { Component, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { RoomInfoDisplay } from '../../components/room-info-display/room-info-display';
import { FloorPlanNavigation } from '../../components/floor-plan-navigation/floor-plan-navigation';
import { RoomInterface } from '../../models/room.interface';
import { PropertyOverviewDisplay } from '../../components/property-overview-display/property-overview-display';
import { PropertyInterface } from '../../models/property.interface';
import { RoomNavigationList } from '../../components/room-navigation-list/room-navigation-list';
import { merge, take } from 'rxjs';
import propertyData from '../../../assets/data/property.json';

@Component({
  selector: 'app-showcase-page',
  imports: [RoomInfoDisplay, FloorPlanNavigation, PropertyOverviewDisplay, RoomNavigationList],
  templateUrl: './showcase-page.html',
  styleUrl: './showcase-page.scss',
})
export class ShowcasePage {
  private readonly modalService = inject(NgbModal);
  private readonly roomModal = viewChild.required<TemplateRef<unknown>>('roomModal');

  propertyToShowcase: PropertyInterface = propertyData as PropertyInterface;
  activeRoom = signal<RoomInterface | undefined>(undefined);

  get roomArray(): RoomInterface[] {
    return this.propertyToShowcase.roomArray;
  }

  onRoomSelect(roomId: string): void {
    this.activeRoom.set(this.roomArray.find((room) => room.id === roomId));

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
        this.activeRoom.set(undefined);
      });
    }
  }
}
