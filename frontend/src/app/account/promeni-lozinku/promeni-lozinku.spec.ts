import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromeniLozinku } from './promeni-lozinku';

describe('PromeniLozinku', () => {
  let component: PromeniLozinku;
  let fixture: ComponentFixture<PromeniLozinku>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromeniLozinku]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PromeniLozinku);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
