import { Pipe, PipeTransform } from '@angular/core';

// Pipe that adds a status label to each task title
@Pipe({
  name: 'taskStatus'
})
export class TaskStatusPipe implements PipeTransform {

  // Transforms the task title based on completion state
  transform(title: string, completed: boolean): string {
    return completed ? `${title} (Completed)` : `${title} (Pending)`;
  }
}
