import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-badge',
  standalone: true,
  templateUrl: './task-badge.component.html',
  styleUrl: './task-badge.component.scss'
})
export class TaskBadgeComponent {
  @Input() priority!: 'low' | 'medium' | 'high';
  @Input() title!: string;
}
