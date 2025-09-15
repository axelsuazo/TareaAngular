import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, TaskFormComponent, TaskListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  tasks = [
    { id: 1, title: 'Estudiar Angular' },
    { id: 2, title: 'Hacer la tarea' }
  ];

  addTask(newTask: string) {
    const id = this.tasks.length + 1;
    this.tasks.push({ id, title: newTask });
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }
}

