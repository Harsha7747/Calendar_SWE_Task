import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-month-nav',
  standalone: true,
  templateUrl: './month-nav.component.html',
  styleUrl: './month-nav.component.scss'
})
export class MonthNavComponent {
  @Output() prev = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  
  onPrev(e: Event) { this.prev.emit(); }
  onNext(e: Event) { this.next.emit(); }
}
