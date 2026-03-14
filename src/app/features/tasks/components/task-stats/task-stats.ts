import { Component, computed, input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-task-stats',
  imports: [MatProgressBarModule],
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.scss',
})
export class TaskStats {
  total = input.required<number>();
  pending = input.required<number>();
  completed = input.required<number>();

  progressPercentage = computed(() => {
    if (this.total() > 0) {
      return (this.completed() / this.total()) * 100;
    }
    return 0;
  });
}
