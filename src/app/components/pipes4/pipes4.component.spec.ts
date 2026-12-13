import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipes4Component } from './pipes4.component';

describe('Pipes4Component', () => {
  let component: Pipes4Component;
  let fixture: ComponentFixture<Pipes4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pipes4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pipes4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
