import { Component, input, output } from '@angular/core';
import { TaskFilter, TaskPriority } from '../../models/task.model';
import { MatButtonModule } from '@angular/material/button';

interface StatusOptions {
  value: TaskFilter;
  label: string;
}

interface PriorityOptions {
  value: TaskPriority | 'all';
  label: string;
}

@Component({
  selector: 'app-task-filter',
  imports: [MatButtonModule],
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.scss',
})
export class TaskFilterComponent {
  statusFilter = input<TaskFilter>('all');
  priorityFilter = input<TaskPriority | 'all'>('all');

  statusOptions: StatusOptions[] = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'completed', label: 'Completadas' },
  ];
  priorityOptions: PriorityOptions[] = [
    { value: 'all', label: 'Todas' },
    { value: 'high', label: 'Alta' },
    { value: 'medium', label: 'Media' },
    { value: 'low', label: 'Baja' },
  ];

  statusChanged = output<TaskFilter>();
  priorityChanged = output<TaskPriority | 'all'>();
}
