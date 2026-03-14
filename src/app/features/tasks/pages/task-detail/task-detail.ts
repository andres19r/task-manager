import { Component, inject, input } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PriorityLabelPipe } from '../../../../shared/pipes/priority-label-pipe';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-task-detail',
  imports: [MatIconModule, RouterModule, DatePipe, PriorityLabelPipe, MatProgressSpinnerModule],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  private taskService = inject(TaskService);
  id = input<string>();
  taskResource = rxResource({
    params: () => ({ id: this.id() }),
    stream: ({ params }) => this.taskService.getTaskById(params.id!),
  });
}
