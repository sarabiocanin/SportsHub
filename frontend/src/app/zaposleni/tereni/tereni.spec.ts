import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tereni } from './tereni';

describe('Tereni', () => {
  let component: Tereni;
  let fixture: ComponentFixture<Tereni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tereni]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tereni);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
