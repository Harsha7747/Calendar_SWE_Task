import { Injectable } from '@angular/core';
import { CalendarDay } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class CalendarService {

  generateGrid(year: number, month: number): CalendarDay[] {
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0, Sun=6
    const cells: CalendarDay[] = [];

    // Leading days from previous month
    for (let i = startOffset - 1; i >= 0; i--) {
      cells.push(this.makeDay(new Date(year, month, -i), false));
    }

    // Current month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(this.makeDay(new Date(year, month, d), true));
    }

    // Trailing days to reach 42 cells
    let next = 1;
    while (cells.length < 42) {
      cells.push(this.makeDay(new Date(year, month + 1, next++), false));
    }

    return cells; // 1D array of 42 cells
  }

  private makeDay(date: Date, isCurrentMonth: boolean): CalendarDay {
    const today = new Date();
    // Use local time zone format to match "YYYY-MM-DD" securely. 
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return {
      date,
      dayNumber: date.getDate(),
      isCurrentMonth,
      isToday: date.toDateString() === today.toDateString(),
      dateKey: `${year}-${month}-${day}`,
    };
  }
}
