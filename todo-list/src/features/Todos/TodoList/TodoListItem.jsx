import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import {
  isValidTodoTitle,
  sanitizeTodoTitle,
  MAX_TITLE_LENGTH,
} from "../../../utils/todoValidation";
import { useEditableTitle } from "../../../hooks/useEditableTitle";

function TodoListItem({
  todo,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
  isListEditing,
}) {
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
              className={`min-w-0 flex-1 cursor-pointer break-words rounded px-2 py-1 transition-colors hover:bg-slate-100 ${
                todo.isCompleted
                  ? "text-slate-500 line-through"
                  : "text-slate-800"
              }`}
            >
              {todo.title}
            </span>
            {isListEditing && (
              <button
                type="button"
                onClick={startEditing}
                aria-label={`Edit ${todo.title}`}
                title="Edit"
                className="shrink-0 cursor-pointer rounded-lg p-2 text-secondary transition-colors hover:bg-slate-100 hover:text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  <path d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                </svg>
              </button>
            )}
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
