import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalChairsComponent } from './modal-chairs.component';

describe('ModalChairsComponent', () => {
  let component: ModalChairsComponent;
  let fixture: ComponentFixture<ModalChairsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalChairsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalChairsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
