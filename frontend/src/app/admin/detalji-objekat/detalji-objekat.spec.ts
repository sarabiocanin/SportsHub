import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetaljiObjekat } from './detalji-objekat';

describe('DetaljiObjekat', () => {
  let component: DetaljiObjekat;
  let fixture: ComponentFixture<DetaljiObjekat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetaljiObjekat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetaljiObjekat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
