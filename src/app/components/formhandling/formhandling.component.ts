import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-formhandling',
  imports: [FormsModule, CommonModule],
  templateUrl: './formhandling.component.html',
  styleUrl: './formhandling.component.css'
})
export class FormhandlingComponent {
  email: string = '';
  password: string = '';

  onSubmit(myform: NgForm) {
    console.log('Email:', this.email);
    console.log('Password:', this.password);
    console.log("form submitted", myform)
  }

}
