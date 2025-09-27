import { Injectable } from '@angular/core';
import { Todo } from './todo';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
private todos: Todo[] = [
    { id: Date.now(), title: 'Learn Angular 19', completed: false }
  ];
  private todos$ = new BehaviorSubject<Todo[]>(this.todos);

  getTodos() {
    return this.todos$.asObservable();
  }

  addTodo(title: string) {
    const t: Todo = { id: Date.now(), title: title.trim(), completed: false };
    this.todos = [t, ...this.todos];
    this.todos$.next(this.todos);
  }

  toggle(todo: Todo) {
    this.todos = this.todos.map(x => x.id === todo.id ? { ...x, completed: !x.completed } : x);
    this.todos$.next(this.todos);
  }

  delete(id: number) {
    this.todos = this.todos.filter(x => x.id !== id);
    this.todos$.next(this.todos);
  }
}
