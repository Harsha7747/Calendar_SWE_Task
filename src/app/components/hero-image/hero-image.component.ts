import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MONTH_IMAGES } from '../../constants/month-images';

@Component({
  selector: 'app-hero-image',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-image.component.html',
  styleUrl: './hero-image.component.scss'
})
export class HeroImageComponent {
  @Input() monthIndex!: number;
  @Input() year!: number;

  get imageUrl(): string {
    return MONTH_IMAGES[this.monthIndex];
  }

  get monthName(): string {
    const d = new Date(this.year, this.monthIndex);
    return d.toLocaleString('default', { month: 'long' });
  }
}
