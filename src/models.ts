export interface Todo {
  id: string
  title: string
  description: string
  category: Category
  completed: boolean
  createdAt: Date
}

export type Category = 'work' | 'personal' | 'shopping'

export const CATEGORIES: Category[] = ['work', 'personal', 'shopping']

export const CATEGORY_LABELS: Record<Category, string> = {
  work: 'Work',
  personal: 'Personal',
  shopping: 'Shopping',
}

export const CATEGORY_COLORS: Record<Category, string> = {
  work: '#3b82f6',
  personal: '#10b981',
  shopping: '#f59e0b',
}
