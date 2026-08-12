import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Objekat } from './objekat';

describe('Objekat', () => {
  let component: Objekat;
  let fixture: ComponentFixture<Objekat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Objekat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Objekat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
