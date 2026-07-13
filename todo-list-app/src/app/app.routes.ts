import { Routes } from '@angular/router';
import { TodoListComponent } from './todos/todo-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'todos', pathMatch: 'full' },
  { path: 'todos', component: TodoListComponent },
];
