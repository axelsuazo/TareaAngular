import { Component, Output, EventEmitter } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  @Output() taskAdded = new EventEmitter<Task>();
  
  taskTitle: string = '';
  taskDescription: string = '';
  isFormValid: boolean = false;

  constructor() { }

  onInputChange(): void {
    this.validateForm();
  }

  validateForm(): void {
    this.isFormValid = this.taskTitle.trim().length > 0 && 
                      this.taskDescription.trim().length > 0;
  }

  onSubmit(): void {
    if (this.isFormValid) {
      const newTask: Task = {
        id: Date.now(),
        title: this.taskTitle.trim(),
        description: this.taskDescription.trim(),
        completed: false,
        createdAt: new Date()
      };
      
      this.taskAdded.emit(newTask);
      this.resetForm();
    }
  }

  resetForm(): void {
    this.taskTitle = '';
    this.taskDescription = '';
    this.isFormValid = false;
  }
}