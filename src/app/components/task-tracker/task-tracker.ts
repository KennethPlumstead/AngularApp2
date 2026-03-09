import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';
import { TaskStyleDirective } from '../../directives/task-style';
import { TaskStatusPipe } from '../../pipes/task-status-pipe';

@Component({
  selector: 'app-task-tracker',
  imports: [CommonModule, FormsModule, TaskStyleDirective, TaskStatusPipe],
  templateUrl: './task-tracker.html',
  styleUrl: './task-tracker.css'
})
export class TaskTracker {
  // Stores the current input value for a new task
  newTaskTitle: string = '';

  // Observable stream of tasks from the service
  tasks$: Observable<Task[]>;

  // Injects the TaskService into the component
  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  // Adds a new task if the input is not empty
  addTask() {
    const trimmedTitle = this.newTaskTitle.trim();

    if (trimmedTitle) {
      this.taskService.addTask(trimmedTitle);
      this.newTaskTitle = '';
    }
  }

  // Toggles the completion state of a task
  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }
}