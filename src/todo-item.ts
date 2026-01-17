import { bindable } from 'aurelia';
import { CATEGORY_LABELS, CATEGORY_COLORS, Todo } from './models';

export class TodoItem {
  @bindable todo!: Todo
  @bindable onDelete?: (todo: Todo) => void

  categoryLabels = CATEGORY_LABELS
  categoryColors = CATEGORY_COLORS

  get categoryColor(): string {
    return this.categoryColors[this.todo.category]
  }


  handleDelete(): void {
    if (confirm(`Delete "${this.todo.title}"?`)) {
      this.onDelete?.(this.todo)
    }
  }

  get formattedDate(): string {
    return this.todo.createdAt.toLocaleDateString()
  }
}
