import { useContext } from "react";
import { TodoItemStoreTwo } from "../store/todo-item-store";

const WelcomeMessage = () => {
  const { items } = useContext(TodoItemStoreTwo);

  return items.length === 0 && <h1 className="welcome">Enjoy Your Day</h1>;
};

export default WelcomeMessage;
