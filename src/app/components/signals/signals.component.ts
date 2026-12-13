import { Component, computed, effect, signal } from '@angular/core';
import { Signal } from '@angular/core';
@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css'
})
export class SignalsComponent {

  count = signal(9)
  bouble = computed(() => this.count() * this.count())
  increment() {
    this.count.update(v => v + 1)
  }
  constructor() {
    effect(() => {
      console.log("hachmichi", this.count)
    })
  }

  rows = signal<number>(5);
  patternType = signal<string>('star-triangle');
  // computed is used when another signal is used on the second signal 
  patternLines = computed<string[]>(() => {
    const n = Math.max(1, Math.min(this.rows() || 1, 25));
    const type = this.patternType();
    const lines: string[] = [];

    if (type === 'star-triangle') {
      for (let i = 1; i <= n; i++) {
        lines.push('* '.repeat(i).trim());
      }
    } else if (type === 'inverted-star') {
      for (let i = n; i >= 1; i--) {
        lines.push('* '.repeat(i).trim());
      }
    } else if (type === 'pyramid') {
      for (let i = 1; i <= n; i++) {
        const spaces = ' '.repeat(n - i);
        const stars = '* '.repeat(i).trimEnd();
        lines.push(spaces + stars);
      }
    } else if (type === 'number-triangle') {
      for (let i = 1; i <= n; i++) {
        let row = '';
        for (let j = 1; j <= i; j++) {
          row += j + ' ';
        }
        lines.push(row.trim());
      }
    } else if (type === 'diamond') {
      for (let i = 1; i <= n; i++) {
        lines.push(' '.repeat(n - i) + '* '.repeat(i).trimEnd());
      }
      for (let i = n - 1; i >= 1; i--) {
        lines.push(' '.repeat(n - i) + '* '.repeat(i).trimEnd());
      }
    }

    return lines;
  });

  onRowsChange(value: string) {
    const num = Number(value);
    this.rows.set(Number.isNaN(num) ? 1 : num);
  }

  onPatternChange(value: string) {
    this.patternType.set(value);
  }

}

