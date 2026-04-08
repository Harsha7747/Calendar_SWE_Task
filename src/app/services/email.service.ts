import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { Task } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EmailService {

  constructor() {
    emailjs.init(environment.emailjs.publicKey);
  }

  async sendTaskReminder(task: Task): Promise<void> {
    const templateParams = {
      to_email:         task.emailTo,
      task_title:       task.title,
      task_description: task.description || 'No description provided',
      task_date:        task.date,
      priority:         task.priority.toUpperCase(),
    };

    try {
      await emailjs.send(
        environment.emailjs.serviceId,
        environment.emailjs.templateId,
        templateParams
      );
      console.log(`✅ Reminder sent for: ${task.title}`);
    } catch (error) {
      console.error('❌ EmailJS send failed:', error);
      throw error;
    }
  }
}
