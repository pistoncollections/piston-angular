import { Component, Input } from '@angular/core';
import { Car } from '../../interfaces/interfaces';

@Component({
  selector: 'app-car',
  imports: [],
  templateUrl: './car.html',
  styleUrl: './car.css',
  host: {
    class: 'block w-full'
  },
})
export class CarComponent {
  @Input() car!: Car;

  get image() {
    return `imgs/models/${this.car.id}.jpg`;
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'imgs/silhouette.png';
  }

  get brand() {
    return this.car.marca;
  }

  get brandUrl() {
    return "#/" + this.car.marca.toLowerCase().replaceAll(' ', '-');
  }

  get orderLink() {
    const fullUrl = window.location.href;
    return `https://wa.me/50686650402?text=Me%20interesa%20comprar%20${fullUrl}`;
  }

  get availability() {
    console.log(this.car.cantidad);
    if (this.car.cantidad > 1) {
      return `Disponibilidad: ${this.car.cantidad} Unidades`;  
    }
    else if (this.car.cantidad == 1) {
      return `Disponibilidad: ${this.car.cantidad} Unidad`;  
    }
    return ''
  }
}
