import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipesapiComponent } from './recipesapi.component';

describe('RecipesapiComponent', () => {
  let component: RecipesapiComponent;
  let fixture: ComponentFixture<RecipesapiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesapiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipesapiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
