import { TestBed } from '@angular/core/testing';
import { Praxis } from './praxis';

describe('Praxis', () => {
  let service: Praxis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Praxis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
