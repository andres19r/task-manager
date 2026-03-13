import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forbiddenWordsValidator } from '../../../../shared/validators/forbidden-words.validator';
import { futureDateValidator } from '../../../../shared/validators/future-date.validator';
import { CreateTaskDto, TaskPriority } from '../../models/task.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonModule } from '@angular/common';

interface PriorityOptions {
  value: TaskPriority;
  label: string;
}

@Component({
  selector: 'app-task-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    CommonModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  private formBuilder = inject(FormBuilder);

  priorityOptions: PriorityOptions[] = [
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];
  taskForm = this.formBuilder.group({
    title: [
      '',
      [Validators.required, Validators.minLength(3), forbiddenWordsValidator(['test', 'todo'])],
    ],
    description: [''],
    priority: ['', Validators.required],
    dueDate: ['', [Validators.required, futureDateValidator]],
  });
  handleSubmit = output<CreateTaskDto>();

  onSubmit(): void {
    if (this.taskForm.invalid) return;
    const formValue = this.taskForm.value;
    const createTaskDto: CreateTaskDto = {
      title: formValue.title!,
      description: formValue.description || '',
      priority: formValue.priority as TaskPriority,
      dueDate: formValue.dueDate!,
    };
    this.handleSubmit.emit(createTaskDto);
    console.log(createTaskDto);
    this.taskForm.reset();
  }
}
