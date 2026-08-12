import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prikaz } from './prikaz';

describe('Prikaz', () => {
  let component: Prikaz;
  let fixture: ComponentFixture<Prikaz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prikaz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Prikaz);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
