import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomNavigationList } from './room-navigation-list';

describe('RoomNavigationList', () => {
  let component: RoomNavigationList;
  let fixture: ComponentFixture<RoomNavigationList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomNavigationList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomNavigationList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
