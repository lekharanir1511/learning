import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-5 hidden md:block">
      <h2 className="text-2xl font-bold text-blue-600 mb-8">Student Panel</h2>

      <nav className="flex flex-col space-y-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/mylearning"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
            }`
          }
        >
          My Learning
        </NavLink>

        <NavLink
          to="/courses"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
            }`
          }
        >
          Courses
        </NavLink>

        <NavLink
          to="/user"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
            }`
          }
        >
          Profile
        </NavLink>
      </nav>
    </div>
  );
}