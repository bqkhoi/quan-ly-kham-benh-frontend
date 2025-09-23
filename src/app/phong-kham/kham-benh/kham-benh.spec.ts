import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KhamBenh } from './kham-benh';

describe('KhamBenh', () => {
  let component: KhamBenh;
  let fixture: ComponentFixture<KhamBenh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KhamBenh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KhamBenh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
