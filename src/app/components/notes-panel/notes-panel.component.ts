import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskStorageService } from '../../services/task-storage.service';

@Component({
  selector: 'app-notes-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './notes-panel.component.html',
  styleUrl: './notes-panel.component.scss'
})
export class NotesPanelComponent implements OnChanges {
  @Input() label!: string;
  @Input() monthKey!: string;

  notes: string = '';

  constructor(private taskStorage: TaskStorageService) {}

  ngOnChanges(): void {
    this.notes = this.taskStorage.getNotes(this.monthKey);
  }

  saveNotes(): void {
    this.taskStorage.saveNotes(this.monthKey, this.notes);
  }

  clearNotes(): void {
    this.notes = '';
    this.saveNotes();
  }
}
