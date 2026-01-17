import { bindable } from 'aurelia';
import { CATEGORIES, Category, CATEGORY_LABELS, Todo } from './models';

export class TodoForm {
  @bindable onSubmit?: (data: Omit<Todo, 'id' | 'createdAt'>) => void

  formData = {
    title: '',
    description: '',
    category: 'work' as Category,
  }

  categories = CATEGORIES
  categoryLabels = CATEGORY_LABELS

  get isValid(): boolean {
    return this.formData.title.trim().length > 0
  }

  handleSubmit(): void {
    if (!this.isValid) return

    this.onSubmit?.({
      title: this.formData.title.trim(),
      description: this.formData.description.trim(),
      category: this.formData.category,
      completed: false,
    })

    this.resetForm()
  }

  resetForm(): void {
    this.formData = {
      title: '',
      description: '',
      category: 'work',
    }
  }

}
