import { useAuth } from "../contexts/AuthContext";
import Logoff from "../features/Logoff";
import Navigation from "./Navigation";

function Header() {
  const { isAuthenticated } = useAuth();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h1 className="text-primary">Get It Done 🚀</h1>
        <div className="flex items-center gap-4">
          <Navigation />
          {isAuthenticated && <Logoff />}
        </div>
      </div>
    </header>
  );
}

export default Header;
