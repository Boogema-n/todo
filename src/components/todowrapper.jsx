import { useState } from "react";
import TodoForm from "./TodoForm";
import Todo from "./Todo";

const TodoWrapper = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    setTodos([...todos, { id: Date.now(), task, isEditing: false }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isEditing: !todo.isEditing }
          : todo
      )
    );
  };

  const updateTodo = (id, newTask) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, task: newTask, isEditing: false }
          : todo
      )
    );
  };

  return (
    <div className="todo-wrapper">
      <h1>Todo List</h1>

      <TodoForm addTodo={addTodo} />

      {todos.map((todo) => (
        <Todo
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
          updateTodo={updateTodo}
        />
      ))}
    </div>
  );
};

export default TodoWrapper;
