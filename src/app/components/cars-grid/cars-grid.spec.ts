import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarsGrid } from './cars-grid';

describe('CarsGrid', () => {
  let component: CarsGrid;
  let fixture: ComponentFixture<CarsGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarsGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(CarsGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
