import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();

  const navItem = (path, label) => (
    <Link
      to={path}
      className={`block px-4 py-3 rounded-xl transition ${
        location.pathname === path
          ? "bg-indigo-600 text-white"
          : "text-gray-400 hover:bg-white/10"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <aside className="w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6">
        <h1 className="text-2xl font-bold text-indigo-500 mb-8">
          FinEdge
        </h1>

        <nav className="space-y-2">
          {navItem("/dashboard", "Dashboard")}
          {navItem("/transactions", "Transactions")}
          {navItem("/budgets", "Budgets")}
        </nav>
      </aside>

      <div className="flex-1 p-10">{children}</div>
    </div>
  );
}