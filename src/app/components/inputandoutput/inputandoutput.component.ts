import { Component } from '@angular/core';
import { ProductComponent } from '../product/product.component';
import { RecipeComponent } from '../recipe/recipe.component';
import { OutputComponent } from '../output/output.component';

@Component({
  selector: 'app-inputandoutput',
  imports: [ProductComponent, RecipeComponent, OutputComponent],
  templateUrl: './inputandoutput.component.html',
  styleUrl: './inputandoutput.component.css'
})
export class InputandoutputComponent {

  productname = "pills"
  pdesc = "this is good pills"
  price = 20

  receiveData(msg: string) {
    alert(msg)
  }
}
