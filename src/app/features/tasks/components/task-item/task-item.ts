import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PriorityLabelPipe } from '../../../../shared/pipes/priority-label-pipe';
import { DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-task-item',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    PriorityLabelPipe,
    DatePipe,
    RouterModule,
  ],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  task = input.required<Task>();
  handleToggle = output<string>();
  handleDelete = output<string>();

  onDeleteTask() {
    const confirmDeletion = window.confirm('Are you sure you want to delete the task?');
    if (!confirmDeletion) return;
    this.handleDelete.emit(this.task().id);
  }

  onToggleTask() {
    this.handleToggle.emit(this.task().id);
  }
}
