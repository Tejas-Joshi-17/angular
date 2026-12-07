import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  public title: string = 'todo-app';
  public editAccess : boolean = false;

  public todo: string = '';

  public todoList: {name: string, editable : boolean}[] = [];

  public addTodo(): void {
    this.todoList.push({
      name: this.todo,
      editable : false
    });
    this.todo = '';
  }

  public editTodo(index : number) : void {
  }

  public deleteTodo(todoValue : string) : void {
    this.todoList = this.todoList.filter((todo) => todo.name !== todoValue);
  }
}
