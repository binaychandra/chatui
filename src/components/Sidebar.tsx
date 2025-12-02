import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Map,
  Users,
  Tag,
  CreditCard,
  Receipt,
  Settings,
  Moon,
  LogOut,
  ChevronRight,
  PanelLeftClose,
  BookOpen
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  mode?: 'manual' | 'agent';
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar, mode = 'agent' }) => {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  // Determine active item based on current route
  const getActiveItem = () => {
    if (location.pathname === '/npd') return 'Pipeline';
    if (location.pathname === '/knowledge-base') return 'Knowledge Base';
    return 'Dashboard';
  };

  const activeItem = getActiveItem();

  const menuSections = mode === 'manual'
    ? [
      {
        title: 'ANALYTICS',
        items: [
          { icon: LayoutDashboard, label: 'Dashboard', badge: null },
          { icon: ShoppingCart, label: 'Sales', badge: null },
          { icon: Package, label: 'Products', badge: null },
          { icon: Users, label: 'Customers', badge: null },
        ]
      },
      {
        title: 'NPD',
        items: [
          { icon: Package, label: 'Pipeline', badge: '5' },
          { icon: Map, label: 'Tracking', badge: null },
          { icon: Tag, label: 'Categories', badge: null },
        ]
      },
      {
        title: 'SYSTEM',
        items: [
          { icon: Settings, label: 'Settings', badge: null },
        ]
      }
    ]
    : [
      {
        title: 'MARKETING',
        items: [
          { icon: LayoutDashboard, label: 'Dashboard', badge: null },
          { icon: BookOpen, label: 'Knowledge Base', badge: null },
          { icon: Package, label: 'Orders', badge: null },
          { icon: Map, label: 'Tracking', badge: null },
          { icon: Users, label: 'Customers', badge: null },
          { icon: Tag, label: 'Discounts', badge: null },
        ]
      },
      {
        title: 'PAYMENTS',
        items: [
          { icon: CreditCard, label: 'Ledger', badge: null },
          { icon: Receipt, label: 'Taxes', badge: null },
        ]
      },
      {
        title: 'SYSTEM',
        items: [
          { icon: Settings, label: 'Settings', badge: null },
        ]
      }
    ];

  return (
    <aside
      className={`
        h-full bg-white border-r border-slate-200 flex flex-col 
        transition-all duration-300 ease-in-out group shadow-sm
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      {/* Logo/Brand Section */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-slate-200 min-h-[64px]">
        <div className={`flex items-center gap-2 ${isCollapsed ? 'hidden' : 'flex'}`}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="text-lg font-bold text-slate-800">Flup</span>
        </div>
        <button
          onClick={toggleSidebar}
          className={`
            p-1.5 rounded-md text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700
            ${isCollapsed ? 'mx-auto' : ''}
          `}
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            {/* Section Header */}
            <div className={`px-3 mb-2 ${isCollapsed ? 'hidden' : 'block'}`}>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {section.title}
              </span>
            </div>

            {/* Section Items */}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                const isActive = activeItem === item.label;
                const linkTo = mode === 'manual'
                  ? (item.label === 'Pipeline' ? '/npd' : item.label === 'Dashboard' ? '/' : item.label === 'Products' ? '/products' : '#')
                  : (item.label === 'Knowledge Base' ? '/knowledge-base' : item.label === 'Dashboard' ? '/' : '#');

                return (
                  <Link
                    key={itemIndex}
                    to={linkTo}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium
                      ${isCollapsed ? 'justify-center' : 'justify-start'}
                      ${isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                    `}
                  >
                    <Icon size={18} className={isActive ? 'text-emerald-600' : 'text-slate-500'} />
                    <span className={`flex-1 text-left whitespace-nowrap ${isCollapsed ? 'hidden' : 'block'}`}>
                      {item.label}
                    </span>
                    {item.badge && !isCollapsed && (
                      <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer Section */}
      <div className="p-3 border-t border-slate-200">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium mb-2
            ${isCollapsed ? 'justify-center' : 'justify-start'}
            text-slate-600 hover:bg-slate-50
          `}
        >
          <Moon size={18} className="text-slate-500" />
          <span className={`flex-1 text-left whitespace-nowrap ${isCollapsed ? 'hidden' : 'block'}`}>
            Dark mode
          </span>
          {!isCollapsed && (
            <div className={`w-9 h-5 rounded-full transition-colors ${isDarkMode ? 'bg-emerald-500' : 'bg-slate-200'} relative`}>
              <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0.5'}`}></div>
            </div>
          )}
        </button>

        {/* User Profile */}
        <div className={`
          w-full flex items-center gap-3 p-2.5 rounded-lg mb-2
          ${isCollapsed ? 'justify-center' : 'justify-start'}
        `}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            HN
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-slate-800 truncate">Harper Nelson</div>
              <div className="text-xs text-slate-500">Admin Manager</div>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium
            ${isCollapsed ? 'justify-center' : 'justify-start'}
            text-slate-600 hover:bg-red-50 hover:text-red-600
          `}
        >
          <LogOut size={18} className="text-slate-500" />
          <span className={`flex-1 text-left whitespace-nowrap ${isCollapsed ? 'hidden' : 'block'}`}>
            Log out
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
