
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        My To-Do App
      </h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-blue-200">
          Home
        </Link>

        <Link to="/tasks" className="hover:text-blue-200">
          My Tasks
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
