import { Component, input, OnInit, signal } from '@angular/core';
import { GoogleSheetService } from '../../services/GoogleSheetService/GoogleSheetService';
import { Car } from '../../interfaces/interfaces';
import { CarComponent } from '../../components/car/car';
import { NotFound } from '../../components/not-found/not-found';

@Component({
  selector: 'app-car-page',
  imports: [CarComponent, NotFound],
  templateUrl: './car.html',
  styleUrl: './car.css',
  host: {
    class: 'block w-full'
  },
})
export class CarPage implements OnInit {
  id = input.required<string>();
  selectedCar = signal<Car | undefined>(undefined);
  carExist = signal<boolean>(false);
  pageLoaded = signal<boolean>(false);

  constructor(private sheetService: GoogleSheetService) { }

  ngOnInit(): void {
    this.sheetService.readSheetData().subscribe({
      next: (data: Car[]) => {
        data.forEach(car => {
          if (car.id == this.id()) {
            this.selectedCar.set(car);
            this.carExist.set(true);
          }
        });
        this.pageLoaded.set(true);
      },
      error: (err) => console.error('Error fetching sheet:', err)
    });
  }
}
