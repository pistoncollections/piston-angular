import { Component, OnInit, signal } from '@angular/core';
import { GoogleSheetService } from '../../services/GoogleSheetService/GoogleSheetService';
import { Hero } from '../../components/hero/hero';
import { CarsGrid } from '../../components/cars-grid/cars-grid';
import { Car } from '../../interfaces/interfaces';

@Component({
  selector: 'app-home-page',
  imports: [Hero, CarsGrid],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage implements OnInit {
  public newCars: any[] = [];
  cars = signal<Car[]>([]);

  constructor(private sheetService: GoogleSheetService) { }

  ngOnInit(): void {
    this.sheetService.readSheetData().subscribe({
      next: (data) => {
        this.newCars = data.slice(-15);
        this.cars.set(data.slice(-15));
      },
      error: (err) => console.error('Error fetching sheet:', err)
    });
  }
}
