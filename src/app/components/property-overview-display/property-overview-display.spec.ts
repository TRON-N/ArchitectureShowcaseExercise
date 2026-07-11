import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyOverviewDisplay } from './property-overview-display';

describe('PropertyOverviewDisplay', () => {
  let component: PropertyOverviewDisplay;
  let fixture: ComponentFixture<PropertyOverviewDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyOverviewDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertyOverviewDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
