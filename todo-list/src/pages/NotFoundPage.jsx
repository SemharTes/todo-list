import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl" aria-hidden="true">
        🕵️
      </p>
      <h2 className="mt-4">404 - Page Not Found</h2>
      <p className="mt-2 text-secondary">
        Sorry, we looked everywhere, even under the completed todos. This page
        doesn't exist.
      </p>

      <nav className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/todos" className="btn btn-primary">
          Go to your Todos
        </Link>
        <Link to="/profile" className="btn btn-secondary">
          View your Profile
        </Link>
        <Link to="/about" className="btn btn-secondary">
          About this app
        </Link>
      </nav>
    </div>
  );
}

export default NotFoundPage;
