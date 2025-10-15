import { useContext, useRef, useState } from "react";
import { TodoItemStoreTwo } from "../store/todo-item-store";

const AddItem = () => {
  const { addTodoItem } = useContext(TodoItemStoreTwo);
  const todoNameElement = useRef(0);
  const todoDateElement = useRef(0);

  const handleAddClick = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const todoDate = todoDateElement.current.value;
    addTodoItem(todoName, todoDate);
    todoNameElement.current.value = "";
    todoDateElement.current.value = "";
  };
  return (
    <div className="row content">
      <div className="col-5 text">
        <input
          type="text"
          className="form-control custom-input"
          placeholder="Enter the Item There"
          ref={todoNameElement}
        />
      </div>
      <div className="col-5 ">
        <input
          type="date"
          className="form-control custom-input"
          ref={todoDateElement}
        />
      </div>
      <div className="col-1 ">
        <button className="btn btn-success" onClick={handleAddClick}>
          Add
        </button>
      </div>
    </div>
  );
};

export default AddItem;
