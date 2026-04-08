import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarDay, Task } from '../../models/task.model';
import { TaskBadgeComponent } from '../task-badge/task-badge.component';
import {HOLIDAYS} from '../../constants/holidays';

@Component({
  selector: 'app-calendar-grid',
  standalone: true,
  imports: [CommonModule, TaskBadgeComponent],
  templateUrl: './calendar-grid.component.html',
  styleUrl: './calendar-grid.component.scss'
})
export class CalendarGridComponent {
  @Input() days: CalendarDay[] = [];
  @Input() startKey: string | null = null;
  @Input() endKey: string | null = null;
  @Input() tasksMap: Record<string, Task[]> = {};
  
  @Output() dayClicked = new EventEmitter<CalendarDay>();
  @Output() openTask = new EventEmitter<CalendarDay>();

  onDayClick(day: CalendarDay, event: Event) {
    this.dayClicked.emit(day);
  }

  onOpenTask(day: CalendarDay, event: Event) {
    event.stopPropagation();
    this.openTask.emit(day);
  }

  isInRange(dateKey: string): boolean {
    if (!this.startKey || !this.endKey) return false;
    // ensure order
    const start = this.startKey < this.endKey ? this.startKey : this.endKey;
    const end = this.startKey > this.endKey ? this.startKey : this.endKey;
    return dateKey > start && dateKey < end;
  }

  getHoliday(dateKey: string): string | null {
    // extract MM-DD
    const mmdd = dateKey.substring(5);
    return HOLIDAYS[mmdd] || null;
  }

  isWeekend(date: Date): boolean {
    const day = date.getDay();
    return day === 0 || day === 6; // Sunday or Saturday
  }
}
