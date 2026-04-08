export interface Task {
  id: string;                        // crypto.randomUUID()
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  date: string;                      // "YYYY-MM-DD"
  emailTo: string;                   // recipient email for reminder
  emailSent: boolean;                // prevent duplicate sends
}

export interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  dateKey: string;   // "YYYY-MM-DD"
}
