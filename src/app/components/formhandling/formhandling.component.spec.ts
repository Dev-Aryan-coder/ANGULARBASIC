import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormhandlingComponent } from './formhandling.component';

describe('FormhandlingComponent', () => {
  let component: FormhandlingComponent;
  let fixture: ComponentFixture<FormhandlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormhandlingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormhandlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
