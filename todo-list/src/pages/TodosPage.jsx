import TodoList from "../features/Todos/TodoList/TodoList";
import TodoForm from "../features/Todos/TodoForm";
import { useReducer, useEffect } from "react";
import SortBy from "../shared/SortBy";
import useDebounce from "../utils/useDebounce";
import FilterInput from "../shared/FilterInput";
import { useAuth } from "../contexts/AuthContext";
import { useSearchParams } from "react-router";
import StatusFilter from "../shared/StatusFilter";
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from "../reducers/todoReducer";

function TodosPage() {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get("status") || "all";
  const pageParam = parseInt(searchParams.get("page") ?? "0", 10);
  const limitParam = parseInt(searchParams.get("limit") ?? "99", 10);
  const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99;
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;
  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  const handleFilterChange = (newTerm) => {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: newTerm,
    });
  };

  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(safePage));
    nextParams.set("limit", String(limit));
    setSearchParams(nextParams);
  };

  useEffect(() => {
    const fetchTodos = async () => {
      dispatch({ type: TODO_ACTIONS.FETCH_START });

      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          page,
          limit,
        };
        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm;
        }
        const params = new URLSearchParams(paramsObject);

        const options = {
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        };
        const resp = await fetch(`/api/tasks?${params}`, options);

        if (resp.status === 401) {
          throw new Error("unauthorized");
        }

        if (!resp.ok) {
          throw new Error("Failed to fetch todos.");
        }

        const { tasks } = await resp.json();
        dispatch({ type: TODO_ACTIONS.FETCH_SUCCESS, payload: tasks });
      } catch (error) {
        console.error("Fetch todos error:", error);
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          payload: "Please check your connection and try again.",
        });
      }
    };

    if (token) {
      fetchTodos();
    }
  }, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit]);

  async function addTodo(todoTitle) {
    const tempId = Date.now();
    const newTodo = { id: tempId, title: todoTitle, isCompleted: false };
    dispatch({ type: TODO_ACTIONS.ADD_TODO_START, payload: newTodo });

    try {
      const resp = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
        body: JSON.stringify({
          title: newTodo.title,
          isCompleted: newTodo.isCompleted,
        }),
      });

      if (!resp.ok) {
        throw new Error("Failed to add todo.");
      }

      const savedTodo = await resp.json();
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: { tempId, savedTodo },
      });
    } catch (error) {
      console.error("Add todo error:", error);
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: { tempId, error: "Couldn't add your todo. Please try again." },
      });
    }
  }

  async function completeTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);
    dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_START, payload: id });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
        body: JSON.stringify({ isCompleted: true }),
      });
      if (!response.ok) {
        throw new Error("Failed to complete todo.");
      }
      dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS });
    } catch (error) {
      console.error("Complete to do error:", error);
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: {
          originalTodo,
          error: "Couldn't complete your todo. Please try again.",
        },
      });
    }
  }

  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: editedTodo,
    });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update todo.");
      }
      dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });
    } catch (error) {
      console.error("Update todo error:", error);
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: {
          originalTodo,
          error: "Couldn't update your todo. Please try again.",
        },
      });
    }
  }

  async function deleteTodo(id) {
    const index = todoList.findIndex((todo) => todo.id === id);
    const originalTodo = todoList[index];

    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_START,
      payload: id,
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to delete todo.");
      }
      dispatch({ type: TODO_ACTIONS.DELETE_TODO_SUCCESS });
    } catch (error) {
      console.error("Delete todo error:", error);
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          originalTodo,
          index,
          error: "Couldn't delete your todo. Please try again.",
        },
      });
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="alert-error flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
          >
            Clear Error
          </button>
        </div>
      )}
      {filterError && (
        <div
          role="alert"
          className="alert-error flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{filterError}</p>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
            >
              Clear Filter Error
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
      <section className="card space-y-4">
        <FilterInput
          filterTerm={filterTerm}
          onFilterChange={handleFilterChange}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <SortBy
            sortBy={sortBy}
            sortDirection={sortDirection}
            onSortByChange={(value) =>
              dispatch({
                type: TODO_ACTIONS.SET_SORT,
                payload: { sortBy: value },
              })
            }
            onSortDirectionChange={(value) =>
              dispatch({
                type: TODO_ACTIONS.SET_SORT,
                payload: { sortDirection: value },
              })
            }
          />
          <StatusFilter />
        </div>
      </section>
      <section className="card">
        <TodoForm onAddTodo={addTodo} />
      </section>

      <section className="card">
        {isTodoListLoading && (
          <p
            role="status"
            className="mb-4 flex items-center gap-2 text-sm text-secondary"
          >
            <span className="spinner" />
            Loading todos...
          </p>
        )}
        <TodoList
          todoList={todoList}
          onCompleteTodo={completeTodo}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
          dataVersion={dataVersion}
          statusFilter={statusFilter}
        />
        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 0}
          >
            Previous
          </button>
          <span className="text-sm text-secondary"> Page {page + 1} </span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handlePageChange(page + 1)}
            disabled={todoList.length < limit}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}

export default TodosPage;
