import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gray-800 text-white min-h-screen p-4">
      <nav className="space-y-2">
        <Link to="/dashboard" className="block hover:text-yellow-300">Dashboard</Link>
        <Link to="/projects" className="block hover:text-yellow-300">Projects</Link>
        <Link to="/employees" className="block hover:text-yellow-300">Employees</Link>
        <Link to="/inventory" className="block hover:text-yellow-300">Inventory</Link>
      </nav>
    </aside>
  );
}
