import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

// Service that manages the task list and sends updates to components
@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // Stores all tasks in memory
  private tasks: Task[] = [];

  // BehaviorSubject keeps the latest version of the task list
  private tasksSubject = new BehaviorSubject<Task[]>(this.tasks);

  // Public observable that components can subscribe to
  tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  constructor() {}

  // Adds a new task to the list
  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false,
      priority: 'medium'
    };

    this.tasks.push(newTask);
    this.tasksSubject.next(this.tasks);
  }

  // Toggles a task between completed and not completed
  toggleTask(id: number) {
    const task = this.tasks.find(t => t.id === id);

    if (task) {
      task.completed = !task.completed;
      this.tasksSubject.next(this.tasks);
    }
  }
}