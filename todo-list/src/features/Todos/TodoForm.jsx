import { useState, useRef } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import {
  isValidTodoTitle,
  sanitizeTodoTitle,
  validateTodoTitle,
  MAX_TITLE_LENGTH,
} from "../../utils/todoValidation";

function TodoForm({ onAddTodo }) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");
  const inputRef = useRef();
  const titleError = workingTodoTitle
    ? validateTodoTitle(workingTodoTitle)
    : "";

  const handleAddTodo = (event) => {
    event.preventDefault();
    if (!isValidTodoTitle(workingTodoTitle)) return;

    onAddTodo(sanitizeTodoTitle(workingTodoTitle));
    setWorkingTodoTitle("");
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleAddTodo} className="space-y-1">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <TextInputWithLabel
            elementId="todoTitle"
            labelText="Todo"
            ref={inputRef}
            value={workingTodoTitle}
            maxLength={MAX_TITLE_LENGTH}
            onChange={(event) => setWorkingTodoTitle(event.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isValidTodoTitle(workingTodoTitle)}
        >
          Add Todo
        </button>
      </div>
      <div className="flex justify-between gap-2 text-sm">
        <p aria-live="polite" className="text-danger">
          {titleError}
        </p>
        <p className="text-secondary">
          {workingTodoTitle.length}/{MAX_TITLE_LENGTH}
        </p>
      </div>
    </form>
  );
}

export default TodoForm;
