import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Heading from "./components/Heading";
import AddItem from "./components/AddItem";
import ItemsArray from "./components/ItemsArray";
import { TodoItemStoreTwo } from "./store/todo-item-store";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const [items, setItems] = useState([
    // {
    //   item: "Buy Milk",
    //   dueDate: "19/8/2025",
    // },
    // {
    //   item: "Buy Ghee",
    //   dueDate: "19/8/2025",
    // },
  ]);

  const addTodoItem = (todoName, todoDate) => {
    console.log(`Item is ${todoName} and date is ${todoDate}`);
    setItems((currVal) => {
      const newItem = [...items, { item: todoName, dueDate: todoDate }];
      return newItem;
    });
  };

  const deleteTodoItem = (todoItem) => {
    console.log(`Deleted Item is  ${todoItem}`);
    const result = items.filter((itemName) => itemName.item !== todoItem);
    setItems(result);
  };

  return (
    <TodoItemStoreTwo.Provider value={{ items, addTodoItem, deleteTodoItem }}>
      <Heading />
      <AddItem />
      <WelcomeMessage />
      <ItemsArray foodItems={items} />
    </TodoItemStoreTwo.Provider>
  );
}

export default App;
