import { Pipe, PipeTransform } from '@angular/core';
import { TaskPriority } from '../../features/tasks/models/task.model';

@Pipe({
  name: 'priorityLabel',
  standalone: true,
})
export class PriorityLabelPipe implements PipeTransform {
  transform(value: TaskPriority): string {
    switch (value) {
      case 'high':
        return '🔴 Alta';
      case 'medium':
        return '🟡 Media';
      case 'low':
        return '🟢 Baja';
      default:
        return '⚪ Desconocida';
    }
  }
}
