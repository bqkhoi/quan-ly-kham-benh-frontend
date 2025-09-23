import { TestBed } from '@angular/core/testing';

import { NhanBenhService } from './nhan-benh-service';

describe('NhanBenhService', () => {
  let service: NhanBenhService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NhanBenhService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
