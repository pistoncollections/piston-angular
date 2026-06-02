import { Component, Input } from '@angular/core';
import { CarCard } from '../car-card/car-card';
import { Car } from '../../interfaces/interfaces';

@Component({
  selector: 'app-cars-grid',
  imports: [CarCard],
  templateUrl: './cars-grid.html',
  styleUrl: './cars-grid.css',
})
export class CarsGrid {
  @Input() carsList: Car[] = [];
  @Input() heading: string = '';
}
