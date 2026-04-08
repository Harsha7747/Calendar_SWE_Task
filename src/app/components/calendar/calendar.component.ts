import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, group } from '@angular/animations';
import { CalendarService } from '../../services/calendar.service';
import { TaskStorageService } from '../../services/task-storage.service';
import { CalendarDay, Task } from '../../models/task.model';
import { HeroImageComponent } from '../hero-image/hero-image.component';
import { MonthNavComponent } from '../month-nav/month-nav.component';
import { CalendarGridComponent } from '../calendar-grid/calendar-grid.component';
import { NotesPanelComponent } from '../notes-panel/notes-panel.component';
import { TaskModalComponent } from '../task-modal/task-modal.component';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    CommonModule, HeroImageComponent, MonthNavComponent, 
    CalendarGridComponent, NotesPanelComponent, TaskModalComponent
  ],
  animations: [
    trigger('pageFlip', [
      transition(':increment', [
        group([
          query(':enter', [
            style({ transform: 'rotateX(0deg)', zIndex: 1 })
          ], { optional: true }),
          query(':leave', [
            style({ transformOrigin: 'top center', transform: 'perspective(2000px) rotateX(0deg)', zIndex: 10, opacity: 1, backfaceVisibility: 'hidden' }),
            animate('900ms cubic-bezier(0.4, 0.0, 0.2, 1)', style({ transform: 'perspective(2000px) rotateX(150deg)', opacity: 0 }))
          ], { optional: true })
        ])
      ]),
      transition(':decrement', [
        group([
          query(':leave', [
            style({ transform: 'rotateX(0deg)', zIndex: 1 })
          ], { optional: true }),
          query(':enter', [
            style({ transformOrigin: 'top center', transform: 'perspective(2000px) rotateX(150deg)', zIndex: 10, opacity: 0, backfaceVisibility: 'hidden' }),
            animate('900ms cubic-bezier(0.4, 0.0, 0.2, 1)', style({ transform: 'perspective(2000px) rotateX(0deg)', opacity: 1 }))
          ], { optional: true })
        ])
      ])
    ])
  ],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent implements OnInit {
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  
  monthAnimationValue = 0; // triggers :increment / :decrement
  coils = Array(32).fill(0);
  
  selectionStart: string | null = null;
  selectionEnd: string | null = null;
  
  showTaskModal = false;
  activeTaskDate: string | null = null;
  tasksMap: Record<string, Task[]> = {};

  pages: { month: number; year: number; key: string; notesLabel: string; days: CalendarDay[] }[] = [];

  constructor(private calendarService: CalendarService, private taskStorage: TaskStorageService) {}

  ngOnInit() {
    this.refreshTasks();
    this.updatePages();
  }

  get currentMonthKey(): string {
    return `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}`;
  }

  get notesLabel(): string {
    if (this.selectionStart && this.selectionEnd) {
      const start = this.selectionStart < this.selectionEnd ? this.selectionStart : this.selectionEnd;
      const end = this.selectionStart > this.selectionEnd ? this.selectionStart : this.selectionEnd;
      return `${start} to ${end}`;
    }
    const d = new Date(this.currentYear, this.currentMonth);
    return `${d.toLocaleString('default', { month: 'long' })} ${this.currentYear}`;
  }

  trackByKey(index: number, page: any): string {
    return page.key;
  }

  updatePages() {
    this.pages = [{
      month: this.currentMonth,
      year: this.currentYear,
      key: this.currentMonthKey,
      notesLabel: this.notesLabel,
      days: this.calendarService.generateGrid(this.currentYear, this.currentMonth)
    }];
  }

  prevMonth() {
    this.monthAnimationValue--;
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.updatePages();
  }

  nextMonth() {
    this.monthAnimationValue++;
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.updatePages();
  }

  refreshTasks() {
    this.tasksMap = {};
    const all = this.taskStorage.getAllTasks();
    all.forEach(t => {
      if (!this.tasksMap[t.date]) this.tasksMap[t.date] = [];
      this.tasksMap[t.date].push(t);
    });
  }

  handleDayClick(day: CalendarDay) {
    if (day.dateKey === this.selectionStart) {
      if (this.selectionEnd) {
        // Reset everything
        this.selectionStart = null;
        this.selectionEnd = null;
      } else {
        // Deselect start
        this.selectionStart = null;
      }
    } else if (day.dateKey === this.selectionEnd) {
      this.selectionEnd = null;
    } else {
      if (!this.selectionStart) {
        this.selectionStart = day.dateKey;
      } else if (!this.selectionEnd) {
        if (day.dateKey < this.selectionStart) {
          this.selectionEnd = this.selectionStart;
          this.selectionStart = day.dateKey;
        } else {
          this.selectionEnd = day.dateKey;
        }
      } else {
        // Restart selection
        this.selectionStart = day.dateKey;
        this.selectionEnd = null;
      }
    }
  }

  openTaskModal(day: CalendarDay) {
    this.activeTaskDate = day.dateKey;
    this.showTaskModal = true;
  }
}
