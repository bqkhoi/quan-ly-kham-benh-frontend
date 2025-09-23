import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NhanBenh } from './nhan-benh';

describe('NhanBenh', () => {
  let component: NhanBenh;
  let fixture: ComponentFixture<NhanBenh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NhanBenh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NhanBenh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
