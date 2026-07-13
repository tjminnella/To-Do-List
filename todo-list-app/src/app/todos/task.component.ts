import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo, TodoStatus } from './todo.model';

const STATUSES: TodoStatus[] = ['New', 'InProgress', 'Rejected', 'Verified', 'Completed'];

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {
  @Input() todo!: Todo;
  @Output() update = new EventEmitter<Todo>();
  @Output() remove = new EventEmitter<number>();

  editing = false;
  editTitle = '';
  editStatus: TodoStatus = 'New';

  statuses = STATUSES;

  startEdit() {
    this.editing = true;
    this.editTitle = this.todo.title;
    this.editStatus = this.todo.status;
  }

  cancel() {
    this.editing = false;
  }

  save() {
    const title = (this.editTitle || '').trim();
    if (!title) return;
    this.update.emit({ ...this.todo, title, status: this.editStatus });
    this.editing = false;
  }

  doDelete() {
    this.remove.emit(this.todo.id);
  }
}
