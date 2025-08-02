import LogoutButton from "../components/LogoutButton";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white shadow">
      <h1 className="text-xl font-semibold text-gray-800">Construction IMS</h1>
      <LogoutButton />
    </nav>
  );
}
import { Link } from "react-router-dom";

export default function Navbar({ onLogout }) {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex space-x-4">
        <Link to="/" className="hover:underline">Dashboard</Link>
        <Link to="/projects" className="hover:underline">Projects</Link>
        <Link to="/employees" className="hover:underline">Employees</Link>
        <Link to="/inventory" className="hover:underline">Inventory</Link>
        <Link to="/procurement" className="hover:underline">Procurement</Link>
        <Link to="/finance" className="hover:underline">Finance</Link>
        <Link to="/documents" className="hover:underline">Documents</Link>
      </div>
      <button
        onClick={onLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
      >
        Logout
      </button>
    </nav>
  );
}
