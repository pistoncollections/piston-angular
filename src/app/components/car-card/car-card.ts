import { Component, Input } from '@angular/core';
import { Car } from '../../interfaces/interfaces';

@Component({
  selector: 'app-car-card',
  imports: [],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css',
})
export class CarCard {
  @Input() car: Car = {
    id: '',
    marca: '',
    tipo: '',
    modelo: '',
    year: 0,
    cantidad: 0,
    precio: 0
  };

  get image() {
    return `imgs/models/${this.car.id}.jpg`;
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'imgs/silhouette.png';
  }

  get brand() {
    let brandLabel = this.car.marca;
    if (this.car.tipo != "Basico") {
      brandLabel += ` ${this.car.tipo}`;
    }
    return brandLabel;
  }

  get goToLink() {
    return `#/modelo/${this.car.id}`;
  }
}
