import { useState } from "react";

const Todo = ({ todo, deleteTodo, editTodo, updateTodo }) => {
  const [value, setValue] = useState(todo.task);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateTodo(todo.id, value);
  };

  return (
    <div className="todo-item">
      {todo.isEditing ? (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      ) : (
        <>
          <span>{todo.task}</span>
          <button onClick={() => editTodo(todo.id)}>Edit</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </>
      )}
    </div>
  );
};

export default Todo;
