import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProizvodUredi } from './proizvod-uredi';

describe('ProizvodUredi', () => {
  let component: ProizvodUredi;
  let fixture: ComponentFixture<ProizvodUredi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProizvodUredi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProizvodUredi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
