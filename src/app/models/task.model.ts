// Defines the structure of a task object used in the app
export interface Task {
  id: number; // Unique ID for each task
  title: string; // Title or name of the task
  completed: boolean; // Tracks whether the task is done
  priority: 'low' | 'medium' | 'high'; // Priority level of the task
  dueDate?: Date; // Optional due date
}