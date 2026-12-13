import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { commonpassword } from '../../validations/commonValidators';

@Component({
  selector: 'app-formhandling2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formhandling2.component.html',
  styleUrl: './formhandling2.component.css'
})
export class Formhandling2Component {
  constructor(private formBuilder: FormBuilder) {

  }
  formGroup!: FormGroup;
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.


    this.formGroup = this.formBuilder.group({
      "email": ["pp@gmail.com", Validators.required],
      "age": ["18", Validators.minLength(10)],
      "password": ["pills@123", [Validators.required, Validators.pattern(/^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/), commonpassword]]
    })
  }

  onSubmit() {
    console.log(this.formGroup.value)
    console.log(this.formGroup)
    console.log(this.formGroup.get('email')?.hasError('required'))
    console.log(this.formGroup.get('password'))
    console.log(this.formGroup.get('age'))
  }
}
