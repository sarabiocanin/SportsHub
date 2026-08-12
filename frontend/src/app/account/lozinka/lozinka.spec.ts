import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lozinka } from './lozinka';

describe('Lozinka', () => {
  let component: Lozinka;
  let fixture: ComponentFixture<Lozinka>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lozinka]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lozinka);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
