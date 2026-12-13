import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'total'
})
export class TotalPipe implements PipeTransform {

  transform(value: string, ...marks: number[]): string {
    let total = marks.reduce((a, b) => a + b)
    return `value ahs got total ${total} marks`;
  }

}
