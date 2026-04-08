import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskStorageService {
  private readonly T_PREFIX = 'cal_tasks_';
  private readonly N_PREFIX = 'cal_notes_';

  getTasksForDate(dateKey: string): Task[] {
    return JSON.parse(localStorage.getItem(this.T_PREFIX + dateKey) || '[]');
  }

  getAllTasks(): Task[] {
    return Object.keys(localStorage)
      .filter(k => k.startsWith(this.T_PREFIX))
      .flatMap(k => JSON.parse(localStorage.getItem(k) || '[]') as Task[]);
  }

  saveTask(task: Task): void {
    const tasks = this.getTasksForDate(task.date);
    tasks.push(task);
    localStorage.setItem(this.T_PREFIX + task.date, JSON.stringify(tasks));
  }

  deleteTask(dateKey: string, taskId: string): void {
    const tasks = this.getTasksForDate(dateKey).filter(t => t.id !== taskId);
    localStorage.setItem(this.T_PREFIX + dateKey, JSON.stringify(tasks));
  }

  markEmailSent(taskId: string): void {
    Object.keys(localStorage)
      .filter(k => k.startsWith(this.T_PREFIX))
      .forEach(k => {
        const tasks: Task[] = JSON.parse(localStorage.getItem(k) || '[]');
        localStorage.setItem(k, JSON.stringify(
          tasks.map(t => t.id === taskId ? { ...t, emailSent: true } : t)
        ));
      });
  }

  getNotes(monthKey: string): string {
    return localStorage.getItem(this.N_PREFIX + monthKey) || '';
  }

  saveNotes(monthKey: string, notes: string): void {
    localStorage.setItem(this.N_PREFIX + monthKey, notes);
  }
}
