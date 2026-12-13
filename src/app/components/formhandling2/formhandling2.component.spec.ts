import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formhandling2Component } from './formhandling2.component';

describe('Formhandling2Component', () => {
  let component: Formhandling2Component;
  let fixture: ComponentFixture<Formhandling2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formhandling2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formhandling2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
