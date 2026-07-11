import { NgTemplateOutlet } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { RoomInterface } from '../../models/room.interface';

@Component({
  selector: 'app-room-navigation-list',
  imports: [NgTemplateOutlet, NgbCollapse],
  templateUrl: './room-navigation-list.html',
  styleUrl: './room-navigation-list.scss',
})
export class RoomNavigationList {
  @Input({ required: true }) roomArray!: RoomInterface[];
  @Input() selectedRoomId: string | null = null;

  @Output() roomSelected = new EventEmitter<string>();

  roomsCollapsed = true;

  toggleRooms(): void {
    this.roomsCollapsed = !this.roomsCollapsed;
  }

  onRoomClick(roomId: string): void {
    this.roomSelected.emit(roomId);
  }
}
