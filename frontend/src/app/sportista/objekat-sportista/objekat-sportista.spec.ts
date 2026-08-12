import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjekatSportista } from './objekat-sportista';

describe('ObjekatSportista', () => {
  let component: ObjekatSportista;
  let fixture: ComponentFixture<ObjekatSportista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjekatSportista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjekatSportista);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
