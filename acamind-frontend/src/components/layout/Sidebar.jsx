import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/cn';
import {
    Award,
    BarChart3,
    BookOpen,
    Calendar,
    ChevronLeft,
    ChevronRight,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    Sun,
    User,
    X
} from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/subjects', label: 'Subjects', icon: BookOpen },
    { path: '/quizzes', label: 'Quizzes', icon: ClipboardList },
    { path: '/results', label: 'Results', icon: Award },
    { path: '/study-plan', label: 'Study Plan', icon: Calendar },
    { path: '/gce-simulator', label: 'GCE Simulator', icon: GraduationCap },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 border-b border-dark-200 dark:border-dark-800",
        collapsed ? "justify-center px-2" : "px-4"
      )}>
        <img src="/logo.svg" alt="AcaMind" className="w-8 h-8" />
        {!collapsed && (
          <span className="ml-3 text-xl font-bold text-primary-600 dark:text-primary-400">
            AcaMind
          </span>
        )}
      </div>

      {/* User Info */}
      <div className={cn(
        "border-b border-dark-200 dark:border-dark-800",
        collapsed ? "p-2 flex justify-center" : "p-4"
      )}>
        <div className={cn(
          "flex items-center",
          collapsed ? "flex-col" : "gap-3"
        )}>
          <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-primary-600" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-dark-900 dark:text-dark-100 truncate">
                {user?.name || 'Student'}
              </p>
              <p className="text-xs text-dark-500 dark:text-dark-400 truncate">
                {user?.email || 'student@acamind.com'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                  : "text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 hover:text-dark-900 dark:hover:text-dark-100",
                collapsed && "justify-center"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 shrink-0",
                active ? "text-primary-600" : ""
              )} />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {active && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-dark-200 dark:border-dark-800 p-2 space-y-1">
        <button
          onClick={toggleTheme}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-all",
            collapsed && "justify-center"
          )}
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-accent-500" />
          ) : (
            <Moon className="w-5 h-5 text-dark-600" />
          )}
          {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>

        <button
          onClick={logout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-danger-600 hover:bg-danger-50 dark:hover:bg-danger-900/20 transition-all",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-dark-900 rounded-lg shadow-md border border-dark-200 dark:border-dark-800"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={cn(
        "lg:hidden fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-dark-900 border-r border-dark-200 dark:border-dark-800 flex flex-col transition-transform duration-300",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:flex fixed inset-y-0 left-0 z-30 bg-white dark:bg-dark-900 border-r border-dark-200 dark:border-dark-800 flex-col transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}>
        {sidebarContent}
        
        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-800 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-dark-600" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-dark-600" />
          )}
        </button>
      </aside>

      {/* Main Content Spacer */}
      <div className={cn(
        "hidden lg:block transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )} />
    </>
  );
};

export default Sidebar;