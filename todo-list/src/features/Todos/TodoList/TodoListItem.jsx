import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import {
  isValidTodoTitle,
  sanitizeTodoTitle,
  MAX_TITLE_LENGTH,
} from "../../../utils/todoValidation";
import { useEditableTitle } from "../../../hooks/useEditableTitle";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo, onDeleteTodo }) {
  const {
    isEditing,
    workingTitle,
    startEditing,
    cancelEdit,
    updateTitle,
    finishEdit,
  } = useEditableTitle(todo.title);

  const handleEdit = (event) => {
    updateTitle(event.target.value);
  };

  const handleCancel = () => {
    cancelEdit();
  };

  const handleUpdate = (event) => {
    if (!isEditing) return;
    event.preventDefault();
    if (!isValidTodoTitle(workingTitle)) return;

    const finalTitle = finishEdit();
    onUpdateTodo({ ...todo, title: sanitizeTodoTitle(finalTitle) });
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete "${todo.title}"? This can't be undone.`))
      return;
    onDeleteTodo(todo.id);
  };

  return (
    <li className="py-3">
      <form
        onSubmit={handleUpdate}
        className={`flex gap-3 ${isEditing ? "flex-wrap items-end" : "items-center"}`}
      >
        {isEditing ? (
          <>
            <div className="min-w-0 flex-1">
              <TextInputWithLabel
                value={workingTitle}
                onChange={handleEdit}
                maxLength={MAX_TITLE_LENGTH}
              />
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleUpdate}
              disabled={!isValidTodoTitle(workingTitle)}
            >
              Update
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
          </>
        ) : (
          <>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="checkbox"
                id={`checkbox${todo.id}`}
                checked={todo.isCompleted}
                onChange={() => onCompleteTodo(todo.id)}
              />
            </label>
            <span
              onClick={startEditing}
              className={`flex-1 cursor-pointer rounded px-2 py-1 transition-colors hover:bg-slate-100 ${
                todo.isCompleted
                  ? "text-slate-500 line-through"
                  : "text-slate-800"
              }`}
            >
              {todo.title}
            </span>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
