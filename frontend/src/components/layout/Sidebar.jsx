import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Server, Gauge, IndianRupee, Cloud, X, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/infrastructure', label: 'Infrastructure', icon: Server },
  { to: '/monitoring', label: 'Monitoring', icon: Gauge },
  { to: '/pricing', label: 'Pricing', icon: IndianRupee },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col bg-slate-800 transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-slate-700 px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-orange-500">
              <Cloud size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">ShopAnalytics</p>
              <p className="text-[10px] text-slate-400">Cloud Dashboard</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white lg:hidden">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="border-t border-slate-700 p-3">
            <div className="rounded-lg px-3 py-3">
              <p className="text-sm font-medium text-white capitalize">{user.username}</p>
              <span className="mt-1 inline-block rounded-md bg-orange-500/20 px-2 py-0.5 text-xs font-medium text-orange-400">
                {user.role}
              </span>
            </div>
            <button
              onClick={logout}
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-700 hover:text-white"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
