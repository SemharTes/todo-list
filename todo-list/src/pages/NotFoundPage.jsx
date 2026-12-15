import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <p>
        Sorry, we looked everywhere, even under the completed todos. This page
        doesn't exist.
      </p>

      <nav>
        <ul>
          <li>
            <Link to="/todos">Go to your todos</Link>
          </li>
          <li>
            <Link to="/profile">View your profile</Link>
          </li>
          <li>
            <Link to="/about">About this app</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NotFoundPage;
