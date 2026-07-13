import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Todo, TodoStatus } from './todo.model';
import { TaskComponent } from './task.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskComponent],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos$!: Observable<Todo[]>;
  newTitle = '';
  newStatus: TodoStatus = 'New';

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.todos$ = this.todoService.todos$;
  }

  setStorage(type: 'local' | 'session' | 'memory') {
    this.todoService.setStorage(type);
  }

  onUpdate(todo: Todo) {
    this.todoService.update(todo);
  }

  onDelete(id: number) {
    this.todoService.delete(id);
  }

  add() {
    const title = this.newTitle?.trim();
    if (!title) return;
    this.todoService.add(title);
    // set the created status if not New by updating the freshly added item
    if (this.newStatus && this.newStatus !== 'New') {
      // last added has id nextId-1, but service doesn't expose nextId; instead read current list
      this.todoService.todos$.subscribe(list => {
        const last = list[list.length - 1];
        if (last) {
          this.todoService.update({ ...last, status: this.newStatus });
        }
      }).unsubscribe();
    }
    this.newTitle = '';
  }

  toggle(todo: Todo) {
    this.todoService.toggleComplete(todo.id);
  }

  delete(todo: Todo) {
    this.todoService.delete(todo.id);
  }
}
