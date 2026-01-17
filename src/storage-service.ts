import { DI } from 'aurelia'

import { Todo } from './models'

export const IStorageService = DI.createInterface<IStorageService>(
    'IStorageService',
    x => x.singleton(StorageService)
)

export interface IStorageService {
    saveTodos(todos: Todo[]): void;
    loadTodos(): Todo[];
    clearTodos(): void;
}

export class StorageService implements IStorageService {
    private readonly STORAGE_KEY = 'aurelia-todos'

    saveTodos(todos: Todo[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(todos))
        } catch (error) {
            console.error('Failed to save todos:', error)
        }
    }

    loadTodos(): Todo[] {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY)
            return data ? JSON.parse(data) : []
        } catch (error) {
            console.error('Failed to load todos:', error)
            return []
        }
    }

    clearTodos(): void {
        localStorage.removeItem(this.STORAGE_KEY)
    }
}
