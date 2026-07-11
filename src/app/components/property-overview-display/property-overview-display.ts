import { Component, inject, Input, OnInit } from '@angular/core';
import { ImageCarousel } from '../image-carousel/image-carousel';
import { PropertyInterface } from '../../models/property.interface';
import { ConfigService } from '../../services/config-service';

@Component({
  selector: 'app-property-overview-display',
  imports: [ImageCarousel],
  templateUrl: './property-overview-display.html',
  styleUrl: './property-overview-display.scss',
})
export class PropertyOverviewDisplay implements OnInit {
  @Input({ required: true }) property!: PropertyInterface;

  propertyImageArray: string[] = [];
  title: string = "";
  price: number = 0;
  address: string = "";
  description: string = "";

  private configService = inject(ConfigService);

  get currencySymbol(): string {
    if (this.configService.currencyCode === 'ZAR') {
      return 'R';
    } else {
      return '';
    }
  }

  ngOnInit(): void {
    this.propertyImageArray = this.property.imageArray;
    this.title = this.property.title;
    this.price = this.property.price;
    this.address = this.property.address;
    this.description = this.property.description;
  }
}
