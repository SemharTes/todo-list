import TodoListItem from "./TodoListItem";
import { useMemo, useState } from "react";

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
  dataVersion,
  statusFilter,
}) {
  const [isListEditing, setIsListEditing] = useState(false);
  const filteredTodoList = useMemo(() => {
    let filteredTodos;
    switch (statusFilter) {
      case "completed":
        filteredTodos = todoList.filter((todo) => todo.isCompleted);
        break;
      case "active":
        filteredTodos = todoList.filter((todo) => !todo.isCompleted);
        break;
      case "all":
      default:
        filteredTodos = todoList;
        break;
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    };
  }, [todoList, dataVersion, statusFilter]);

  const getEmptyMessage = () => {
    switch (statusFilter) {
      case "completed":
        return "No completed todos yet. Complete some tasks to see them here.";
      case "active":
        return "No active todos. Add a todo above to get started.";
      case "all":
      default:
        return "Add todo above to get started.";
    }
  };

  return filteredTodoList.todos.length === 0 ? (
    <div className="py-10 text-center">
      <p className="text-4xl" aria-hidden="true">
        📝
      </p>
      <p className="mt-2 text-sm text-secondary">{getEmptyMessage()}</p>
    </div>
  ) : (
    <>
      <div className="mb-2 flex items-center justify-between">
        <h2>My Todos</h2>
        <button
          type="button"
          className={`btn ${isListEditing ? "btn-accent" : "btn-outline"}`}
          onClick={() => setIsListEditing((prev) => !prev)}
        >
          {isListEditing ? "Done" : "Edit"}
        </button>
      </div>
      <ul className="divide-y divide-slate-200">
        {filteredTodoList.todos.map((todo) => (
          <TodoListItem
            key={todo.id}
            todo={todo}
            onCompleteTodo={onCompleteTodo}
            onUpdateTodo={onUpdateTodo}
            onDeleteTodo={onDeleteTodo}
            isListEditing={isListEditing}
          />
        ))}
      </ul>
    </>
  );
}

export default TodoList;
