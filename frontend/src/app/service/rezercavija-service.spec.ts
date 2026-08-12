import { TestBed } from '@angular/core/testing';

import { RezercavijaService } from './rezercavija-service';

describe('RezercavijaService', () => {
  let service: RezercavijaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RezercavijaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
