function AboutPage() {
  return (
    <div className="space-y-6">
      <h2>About Get It Done</h2>
      <p className="text-secondary">
        Get It Done is a todo app for keeping track of your tasks. Log in to
        add, edit, complete, sort, and search your todos.
      </p>

      <section className="card">
        <h3 className="mb-3">Features</h3>
        <ul className="list-disc space-y-1 pl-5 text-slate-700 marker:text-primary">
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Log in and log off, with your todos saved to your account
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Add new todos, which show up instantly while saving in the
            background
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Mark todos as complete
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Edit a todo's title by clicking on it
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Sort todos by creation date or title, in ascending or descending
            order
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Search todos by title as you type
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            Clear error messages, with a one-click reset for filters and sorting
          </li>
        </ul>
      </section>

      <section className="card">
        <h3 className="mb-3">Technologies Used</h3>
        <ul className="flex flex-wrap gap-2">
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            <strong>React</strong>: builds the user interface, with hooks like
            useState, useEffect, useReducer, useContext, and useMemo
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            <strong>React Router</strong>: handles navigation between pages and
            protects pages that require logging in
          </li>
          <li className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-primary">
            <strong>Vite</strong>: runs the development server and builds the
            app
          </li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
