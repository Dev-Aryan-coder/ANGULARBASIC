import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Observable, catchError, filter, from, interval, map, of } from 'rxjs';
@Component({
  selector: 'app-observable',
  imports: [CommonModule],
  templateUrl: './observable.component.html',
  styleUrl: './observable.component.css'
})
export class ObservableComponent {


  data: any[] = []
  observable = new Observable((observer) => {

    setTimeout(() => { observer.next(11) }, 1000)
    setTimeout(() => { observer.next(13) }, 2000)
    setTimeout(() => { observer.next(12) }, 3000)
    setTimeout(() => { observer.next(14) }, 4000)
    setTimeout(() => { observer.next(15) }, 5000)
    setTimeout(() => { observer.complete() }, 3500)
  })

  getData1() {
    this.observable.subscribe({
      next: (v) => {
        this.data.push(v);
        console.log(v);
      },
      error: (error) => { console.log(error) },
      complete: () => { }
    })
  }

  getData2() {
    this.data = [];
    from("hello")
      .subscribe(
        {
          next: (v) => this.data.push(v)
        }
      )
  }

  getData3() {
    this.data = [];
    of(12, "hello", 45, "bye")
      .subscribe(
        {
          next: (v) => this.data.push(v)
        }
      )
  }
  getData4() {
    this.data = [];
    interval(1000)
      .subscribe(
        {
          next: (v) => this.data.push(v)
        }
      )
  }

  getData5() {
    this.data = [];
    from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
      .pipe(filter((n) => n % 2 === 0))
      .subscribe({
        next: (v) => this.data.push(v)
      });
  }

  getdata6() {
    this.data = [];
    let sub = interval(1000)
      .pipe(
        map((v) => {
          if (v === 3) {
            throw new Error('Value 3 encountered');
          }
          return v;
        }),
        catchError((err) => {
          console.log(err.message);
          return of(12, 67, 45);
        })
      )
      .subscribe({
        next: (v) => this.data.push(v)
      });
  }
}
