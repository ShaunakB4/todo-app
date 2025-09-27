import { Component } from '@angular/core';
import { Todo } from '../todo';
import { TodoService } from '../todo.service';
import { FormsModule,  } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
todos: Todo[] = [];
  newTitle = '';

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.todoService.getTodos().subscribe(t => this.todos = t);
  }

  add() {
    if (!this.newTitle.trim()) return;
    this.todoService.addTodo(this.newTitle);
    this.newTitle = '';
  }

  toggle(todo: Todo) {
    this.todoService.toggle(todo);
  }

  deleteTodo(id: number) {
    this.todoService.delete(id);
  }
}
