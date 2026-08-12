import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Statistika } from './statistika';

describe('Statistika', () => {
  let component: Statistika;
  let fixture: ComponentFixture<Statistika>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statistika]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Statistika);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
