import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberModalComponent } from './number-modal.component';

describe('NumberModalComponent', () => {
  let component: NumberModalComponent;
  let fixture: ComponentFixture<NumberModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumberModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
