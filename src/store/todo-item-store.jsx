import { createContext } from "react";

export const TodoItemStoreTwo = createContext({
  items: [],
  addTodoItem: () => {},
  deleteTodoItem: () => {},
});
