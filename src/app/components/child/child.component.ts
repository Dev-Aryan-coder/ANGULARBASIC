import { Component, ElementRef, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  @Input() name = "nisha"

  constructor() {
    console.log(this.name)
  }

  ngOnInit() {
    console.log(this.name)
  }

  ngOnChanges() {
    console.log(this.name)
  }
  ngOnDestroy() {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    console.log("component destroyed")
  }
  ngAfterContentChecked() {
    //Called after every check of the component's or directive's content.
    //Add 'implements AfterContentChecked' to the class.
    console.log("ngaftercontentchecked")
  }
  ngAfterContentInit() {
    //Called after ngOnInit when the component's or directive's content has been initialized.
    //Add 'implements AfterContentInit' to the class.
    console.log("ngaftercontentinit")

  }
  @ViewChild('para') paragraph!: ElementRef;

  changestyle() {
    console.log(this.paragraph.nativeElement)
    this.paragraph.nativeElement.style.color = 'red';
  }

  ngAfterViewInit() {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    console.log("ngafterviewinit", this.paragraph)
  }
}

