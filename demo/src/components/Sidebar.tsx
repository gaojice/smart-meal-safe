import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShieldCheck, Store, Users, Settings,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '仪表盘' },
  { to: '/food-safety', icon: ShieldCheck, label: '食品安全监管' },
  { to: '/operations', icon: Store, label: '食堂运营管理' },
  { to: '/services', icon: Users, label: '师生服务' },
  { to: '/settings', icon: Settings, label: '系统设置' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={`relative flex flex-col h-screen bg-white/80 backdrop-blur-xl border-r border-white/40 shadow-xl transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-gray-100/50">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center ai-pulse flex-shrink-0">
          <span className="text-white font-bold text-sm">智</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-base font-bold text-foreground whitespace-nowrap">SmartMealSafe</h1>
            <p className="text-xs text-muted-foreground whitespace-nowrap">校园智慧食堂</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-primary/10 text-primary font-semibold shadow-sm'
                  : 'text-muted-foreground hover:bg-gray-100/60 hover:text-foreground'
              }`}
            >
              <Icon size={20} className={`flex-shrink-0 ${isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`} />
              {!collapsed && <span className="text-sm whitespace-nowrap">{label}</span>}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-6 rounded-full bg-primary" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
