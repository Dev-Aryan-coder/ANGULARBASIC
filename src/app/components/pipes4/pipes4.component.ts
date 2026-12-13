import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WelcomePipe } from '../../pipes4/welcome.pipe';
import { TotalPipe } from '../../pipes4/total.pipe';
@Component({
  selector: 'app-pipes4',
  imports: [CommonModule, WelcomePipe, TotalPipe],
  templateUrl: './pipes4.component.html',
  styleUrl: './pipes4.component.css'
})
export class Pipes4Component {
  msg = "angular is easy"

  hACHMICHI = { ID: 999, NAME: "HACIMICHI!!", AGE: 19999 }

  Currdate = new Date()
}
