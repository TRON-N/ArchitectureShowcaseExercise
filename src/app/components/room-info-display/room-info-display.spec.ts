import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomInfoDisplay } from './room-info-display';

describe('RoomInfoDisplay', () => {
  let component: RoomInfoDisplay;
  let fixture: ComponentFixture<RoomInfoDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomInfoDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomInfoDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
