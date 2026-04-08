import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import { TaskStorageService } from '../../services/task-storage.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './task-modal.component.html',
  styleUrl: './task-modal.component.scss'
})
export class TaskModalComponent implements OnInit {
  @Input() selectedDate!: string;
  @Output() close = new EventEmitter<void>();
  @Output() tasksChanged = new EventEmitter<void>();

  taskForm: FormGroup;
  existingTasks: Task[] = [];

  constructor(private fb: FormBuilder, private taskStorage: TaskStorageService) {
    this.taskForm = this.fb.group({
      title:       ['', Validators.required],
      description: [''],
      priority:    ['medium', Validators.required],
      emailTo:     ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.existingTasks = this.taskStorage.getTasksForDate(this.selectedDate);
  }

  addTask(): void {
    if (this.taskForm.invalid) return;
    const newTask: Task = {
      id:        crypto.randomUUID(),
      date:      this.selectedDate,
      emailSent: false,
      ...this.taskForm.value,
    };
    this.taskStorage.saveTask(newTask);
    this.tasksChanged.emit();
    this.taskForm.reset({ priority: 'medium' });
    this.loadTasks();
  }

  deleteTask(id: string): void {
    this.taskStorage.deleteTask(this.selectedDate, id);
    this.tasksChanged.emit();
    this.loadTasks();
  }
}
