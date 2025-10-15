import { useContext } from "react";
import { TodoItemStoreTwo } from "../store/todo-item-store";

const DisplayItem = ({ todoItem, todoDate }) => {
  const { deleteTodoItem } = useContext(TodoItemStoreTwo);
  return (
    <div className="row content">
      <div className="col-5 text">{todoItem}</div>
      <div className="col-5 ">{todoDate}</div>
      <div className="col-1 ">
        <button
          className="btn btn-danger"
          onClick={() => deleteTodoItem(todoItem)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
export default DisplayItem;
