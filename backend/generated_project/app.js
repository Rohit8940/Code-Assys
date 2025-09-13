// app.js - Core data model and persistence layer for the Todo application
// ---------------------------------------------------------------
// This module defines a `Todo` class representing a single todo item and a
// `TodoStore` singleton responsible for persisting the collection of todos
// to `localStorage`. The store is exposed on the global `window` object so
// that other modules (e.g., UI rendering and event handling) can interact
// with it.

// -----------------------------------------------------------------
// Todo class definition
// -----------------------------------------------------------------
class Todo {
  /**
   * Create a new Todo instance.
   * @param {string} id - Unique identifier (UUID).
   * @param {string} text - The todo description.
   * @param {boolean} completed - Completion state.
   */
  constructor(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }
}

// -----------------------------------------------------------------
// TodoStore singleton – handles loading, saving and mutating todos.
// -----------------------------------------------------------------
const TodoStore = (function () {
  // Private in‑memory list of Todo objects.
  let _todos = [];

  // Key used in localStorage.
  const STORAGE_KEY = "todos";

  // Utility: generate a UUID. Uses the native crypto API when available.
  function _generateId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    // Fallback – simple random string (not a true UUID but sufficient).
    return "todo-" + Math.random().toString(36).substr(2, 9);
  }

  // -----------------------------------------------------------------
  // Public API
  // -----------------------------------------------------------------
  return {
    /**
     * Load todos from localStorage. Parses the stored JSON and converts each
     * plain object into a `Todo` instance.
     * @returns {Todo[]} Array of Todo objects.
     */
    load() {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        _todos = [];
        return [];
      }
      try {
        const data = JSON.parse(raw);
        // Ensure we always work with Todo instances.
        _todos = data.map(
          (item) => new Todo(item.id, item.text, Boolean(item.completed))
        );
      } catch (e) {
        console.error("Failed to parse todos from localStorage", e);
        _todos = [];
      }
      return _todos.slice(); // return a shallow copy
    },

    /**
     * Persist the current todo list to localStorage.
     * @param {Todo[]} todos - Array of Todo objects to store.
     */
    save(todos) {
      // Keep internal state in sync.
      _todos = todos.slice();
      try {
        const serialized = JSON.stringify(_todos);
        localStorage.setItem(STORAGE_KEY, serialized);
      } catch (e) {
        console.error("Failed to save todos to localStorage", e);
      }
    },

    /**
     * Add a new todo with the given text.
     * @param {string} text - Description of the new todo.
     * @returns {Todo} The newly created Todo object.
     */
    add(text) {
      const newTodo = new Todo(_generateId(), text, false);
      _todos.push(newTodo);
      this.save(_todos);
      return newTodo;
    },

    /**
     * Toggle the completed flag of the todo identified by `id`.
     * @param {string} id - Identifier of the todo to toggle.
     */
    toggle(id) {
      const todo = _todos.find((t) => t.id === id);
      if (todo) {
        todo.completed = !todo.completed;
        this.save(_todos);
      }
    },

    /**
     * Delete a todo by its identifier.
     * @param {string} id - Identifier of the todo to remove.
     */
    delete(id) {
      const originalLength = _todos.length;
      _todos = _todos.filter((t) => t.id !== id);
      if (_todos.length !== originalLength) {
        this.save(_todos);
      }
    },

    /**
     * Remove all completed todos from the store.
     */
    clearCompleted() {
      const hasCompleted = _todos.some((t) => t.completed);
      if (hasCompleted) {
        _todos = _todos.filter((t) => !t.completed);
        this.save(_todos);
      }
    },

    /**
     * Get a copy of the current in‑memory todo list.
     * @returns {Todo[]}
     */
    getAll() {
      return _todos.slice();
    },
  };
})();

// Expose the store globally for other scripts.
window.TodoStore = TodoStore;

// Optionally, load the initial state immediately so that the store is ready.
TodoStore.load();
