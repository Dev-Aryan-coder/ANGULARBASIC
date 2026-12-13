import { Component } from '@angular/core';
import { deactivate } from '../../guards/authdeactivate.guard';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements deactivate {
  isSaved = false
  save() {
    this.isSaved = !this.isSaved
  }
  canexit() {
    return this.isSaved
  }
}
