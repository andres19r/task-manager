import { Component, inject, OnInit } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { TaskFilterComponent, TaskForm, TaskItem, TaskStats } from '../../components';
import { CreateTaskDto, TaskFilter, TaskPriority } from '../../models/task.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-task-list',
  imports: [
    TaskStats,
    TaskForm,
    TaskFilterComponent,
    TaskItem,
    MatProgressSpinnerModule,
    MatButtonModule,
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  private readonly taskService = inject(TaskService);

  statusFilter = this.taskService.statusFilter;
  priorityFilter = this.taskService.priorityFilter;
  filteredTasks = this.taskService.filteredTasks;
  totalCount = this.taskService.totalCount;
  pendingCount = this.taskService.pendingCount;
  completedCount = this.taskService.completedCount;
  loading = this.taskService.loading;
  error = this.taskService.error;

  ngOnInit(): void {
    this.taskService.loadTasks();
  }

  onStatusChange(newStatus: TaskFilter) {
    this.taskService.changeStatusFilter(newStatus);
  }

  onPriorityChange(newPriority: TaskPriority | 'all') {
    this.taskService.changePriorityFilter(newPriority);
  }

  retryLoadTasks() {
    this.taskService.loadTasks();
  }

  onTaskCreated(newTask: CreateTaskDto) {
    this.taskService.createTask(newTask).subscribe();
  }

  onToggle(taskId: string) {
    this.taskService.toggleTask(taskId);
  }

  onDelete(taskId: string) {
    this.taskService.deleteTask(taskId);
  }
}
