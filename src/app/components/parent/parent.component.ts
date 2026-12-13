import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { CommonEngine } from '@angular/ssr/node';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent, CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {

  username = "anisha"
  changeName(name: string) {
    this.username = name;
  }
  isvisible = true;

  changevisible() {
    this.isvisible = !this.isvisible;
  }
}
