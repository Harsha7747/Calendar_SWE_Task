import { Component, OnInit } from '@angular/core';
import { CalendarComponent } from './components/calendar/calendar.component';
import { TaskStorageService } from './services/task-storage.service';
import { EmailService } from './services/email.service';

@Component({
  selector: 'app-root',
  imports: [CalendarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  
  constructor(
    private taskStorage: TaskStorageService,
    private emailService: EmailService
  ) {}

  ngOnInit(): void {
    // Send today's reminders on init if not sent yet
    const today = new Date().toISOString().split('T')[0];
    const allTasks = this.taskStorage.getAllTasks();

    allTasks
      .filter(t => t.date === today && !t.emailSent && t.emailTo)
      .forEach(task => {
        this.emailService.sendTaskReminder(task)
          .then(() => this.taskStorage.markEmailSent(task.id))
          .catch(() => {});
      });
  }
}

