function AboutPage() {
  return (
    <div>
      <h2>About Get It Done</h2>
      <p>
        Get It Done is a todo app for keeping track of your tasks. Log in to
        add, edit, complete, sort, and search your todos.
      </p>

      <section>
        <h3>Features</h3>
        <ul>
          <li>Log in and log off, with your todos saved to your account</li>
          <li>
            Add new todos, which show up instantly while saving in the
            background
          </li>
          <li>Mark todos as complete</li>
          <li>Edit a todo's title by clicking on it</li>
          <li>
            Sort todos by creation date or title, in ascending or descending
            order
          </li>
          <li>Search todos by title as you type</li>
          <li>
            Clear error messages, with a one-click reset for filters and sorting
          </li>
        </ul>
      </section>

      <section>
        <h3>Technologies Used</h3>
        <ul>
          <li>
            <strong>React</strong>: builds the user interface, with hooks like
            useState, useEffect, useReducer, useContext, and useMemo
          </li>
          <li>
            <strong>React Router</strong>: handles navigation between pages and
            protects pages that require logging in
          </li>
          <li>
            <strong>Vite</strong>: runs the development server and builds the
            app
          </li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
