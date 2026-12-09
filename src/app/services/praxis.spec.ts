import { TestBed } from '@angular/core/testing';
import { PraxisService } from './praxis';

describe('PraxisService', () => {
  let service: PraxisService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PraxisService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});