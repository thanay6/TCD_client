import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Settings,
  FileText,
  Code,
  CreditCard,
  X,
} from "lucide-react";

import { NavLink } from 'react-router-dom';

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Admins",
    path: "/admin/admin",
    icon: Users,
  },
  {
    name: "Skills",
    path: "/admin/skills",
    icon: Code,
  },
  {
    name: "Plans",
    path: "/admin/plans",
    icon: CreditCard,
  },
  {
    name: "Subscriptions",
    path: "/admin/subscriptions",
    icon: CreditCard,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: ShoppingBag,
  },
  {
    name: "Reports",
    path: "/admin/reports",
    icon: FileText,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>

        <div className="sidebar-header">
          <h2>AdminPanel</h2>

          <button
            className="mobile-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
                onClick={onClose}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

      </aside>

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}
    </>
  );
};

export default Sidebar;