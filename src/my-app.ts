import { resolve } from 'aurelia';
import { IStorageService } from './storage-service';
import { CATEGORIES, Category, Todo } from './models';

export class MyApp {
  private readonly storage = resolve(IStorageService)

  todos: Todo[] = []
  filterCategory: Category | 'all' = 'all'
  filterCompleted: 'all' | 'active' | 'completed' = 'all'

  constructor () {
    this.loadTodos()
  }

  // Computed property for filtered todos
  get filteredTodos(): Todo[] {
    let filtered = this.todos

    // Filter by category
    if (this.filterCategory !== 'all') {
      filtered = filtered.filter(todo => todo.category === this.filterCategory)
    }

    // Filter by completion status
    if (this.filterCompleted === 'active') {
      filtered = filtered.filter(todo => !todo.completed)
    } else if (this.filterCompleted === 'completed') {
      filtered = filtered.filter(todo => todo.completed)
    }

    return filtered
  }

  // Statistics computed properties
  get totalTodos(): number {
    return this.todos.length
  }

  get activeTodos(): number {
    return this.todos.filter(todo => !todo.completed).length
  }

  get completedTodos(): number {
    return this.todos.filter(todo => todo.completed).length
  }

  get categories(): (Category | 'all')[] {
    return ['all', ...CATEGORIES]
  }

  // Todo operations
  addTodo(todo: Omit<Todo, 'id' | 'createdAt'>): void {
    const newTodo: Todo = {
      ...todo,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }

    this.todos.push(newTodo)
    this.saveTodos()
  }

  // toggleTodo(todo: Todo): void {
  //   todo.completed = !todo.completed
  //   this.saveTodos()
  // }

  deleteTodo(todo: Todo): void {
    const index = this.todos.indexOf(todo)
    if (index > -1) {
      this.todos.splice(index, 1)
      this.saveTodos()
    }
  }

  clearCompleted(): void {
    this.todos = this.todos.filter(todo => !todo.completed)
    this.saveTodos()
  }

  // Persistence
  private saveTodos(): void {
    this.storage.saveTodos(this.todos)
  }

  private loadTodos(): void {
    const loaded = this.storage.loadTodos()
    this.todos = loaded.map(todo => ({
      ...todo,
      createdAt: new Date(todo.createdAt),
    }))
  }
}
