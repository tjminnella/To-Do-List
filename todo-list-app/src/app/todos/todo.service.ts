import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo, TodoStatus } from './todo.model';

type StorageType = 'local' | 'session' | 'memory';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private _todos = new BehaviorSubject<any[]>([]);
  public readonly todos$ = this._todos.asObservable() as import('rxjs').Observable<Todo[]>;
  private nextId = 1;
  private storage: StorageType = 'local';

  constructor() {
    this.load();
  }

  setStorage(type: StorageType) {
    this.storage = type;
    this.load();
  }

  private storageKey() {
    return 'todo-app-data';
  }

  private save() {
    try {
      const data = JSON.stringify(this._todos.value);
      if (this.storage === 'local') {
        localStorage.setItem(this.storageKey(), data);
      } else if (this.storage === 'session') {
        sessionStorage.setItem(this.storageKey(), data);
      }
      // memory -> do nothing
    } catch (e) {
      // ignore storage errors
      // keep in memory
    }
  }

  private load() {
    try {
      let raw: string | null = null;
      if (this.storage === 'local') raw = localStorage.getItem(this.storageKey());
      else if (this.storage === 'session') raw = sessionStorage.getItem(this.storageKey());

      if (raw) {
        const parsed = JSON.parse(raw) as any[];
        const isValidStatus = (s: any): s is TodoStatus =>
          s === 'New' || s === 'InProgress' || s === 'Rejected' || s === 'Verified' || s === 'Completed';
        const arr: Todo[] = parsed.map((o) => ({
          id: Number(o.id) || 0,
          title: String(o.title || ''),
          status: isValidStatus(o.status) ? o.status : 'New'
        }));
        this._todos.next(arr);
        this.nextId = arr.reduce((m, t) => Math.max(m, t.id), 0) + 1;
        return;
      }
    } catch (e) {
      // ignore
    }
    // default empty
    this._todos.next([]);
    this.nextId = 1;
  }

  add(title: string) {
    const todo: Todo = { id: this.nextId++, title, status: 'New' };
    this._todos.next([...this._todos.value, todo]);
    this.save();
  }

  update(updated: Todo) {
    const list = this._todos.value.map((t) => (t.id === updated.id ? { ...updated } : t));
    this._todos.next(list);
    this.save();
  }

  delete(id: number) {
    this._todos.next(this._todos.value.filter((t) => t.id !== id));
    this.save();
  }

  toggleComplete(id: number) {
    const list = this._todos.value.map((t) =>
      t.id === id ? { ...t, status: t.status === 'Completed' ? 'New' : 'Completed' } : t
    );
    this._todos.next(list);
    this.save();
  }
}

