import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      { id: Date.now(), text: task, completed: false }
    ]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "pending") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="app-wrapper">
      <div className="todo-box">
        <h2>Basic Todo App</h2>

        {/* Add task */}
        <input
          type="text"
          value={task}
          placeholder="Enter task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>

        {/* Counts */}
        <p>Pending: {pendingCount}</p>
        <p>Completed: {completedCount}</p>

        {/* Filters */}
        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>

        <hr />

        {/* Tasks */}
        <ul>
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleTask(todo.id)}
              className={todo.completed ? "done" : ""}
            >
              {todo.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
