import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {
  name = "pillubhai";
  age = 20
  color = "red"
  padding = "20px"

  onclc() {
    alert("hello pillls")
  }
  changeColor(color: string) {
    this.color = color
  }
}
