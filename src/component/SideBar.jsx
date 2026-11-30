import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  BarChart3,
  FileText,
  Layers,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";


const navigation = [
  {
    items: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Tickets",
        path: "/tickets",
        icon: FileText,
      },
    ],
  },
];


export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const location = useLocation();

  const [reportsOpen, setReportsOpen] = useState(
    location.pathname.startsWith("/reports")
  );

  const linkClass = ({ isActive }) =>
    `flex w-full items-center rounded-lg py-3 text-sm transition ${collapsed ? "justify-center px-0" : "gap-3 px-3"
    } ${isActive
      ? "bg-ActiveColor !text-white"
      : "text-slate-300 hover:bg-ActiveColor hover:text-white"
    }`;

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen flex-col bg-SidebarBG text-white transition-all duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${collapsed ? "w-[76px]" : "w-64"
          } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Logo + Toggle */}
        <div
          className={`flex h-[72px] shrink-0 items-center border-BorderColor border-b border-r ${collapsed
            ? "justify-center px-2"
            : "justify-between gap-2 px-4"
            }`}
        >
          {!collapsed && (
            <h3 className="whitespace-nowrap text-4xl font-bold ">
              TickFlow<span className="text-blue-500">.</span>
            </h3>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden shrink-0   lg:block"
          >
            {collapsed ? (
              <PanelLeftOpen size={21} />
            ) : (
              <PanelLeftClose size={21} />
            )}
          </button>



          {/* ************************************************************************ */}
          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className=" lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto overflow-x-hidden p-3">
          {navigation.map((section) => (
            <div key={section.heading}>
              {!collapsed && (
                <p className="mb-3 mt-2 whitespace-nowrap px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {section.heading}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  if (item.children) {
                    const isActive = location.pathname.startsWith("/reports");

                    return (
                      <div key={item.title}>
                        <button
                          type="button"
                          title={collapsed ? item.title : undefined}
                          onClick={() => {
                            if (collapsed) {
                              setCollapsed(false);
                              setReportsOpen(true);
                            } else {
                              setReportsOpen((prev) => !prev);
                            }
                          }}
                          className={`flex w-full items-center rounded-lg py-3 text-sm transition  ${collapsed
                            ? "justify-center px-0"
                            : "justify-between gap-3 px-3 "
                            } ${isActive
                              ? "bg-slate-800 text-white"
                              : " hover:bg-slate-800 hover:text-white"
                            }`}
                        >
                          <span
                            className={`flex items-center ${collapsed ? "" : "gap-3"
                              }`}
                          >
                            <Icon size={20} className="shrink-0" />
                            {!collapsed && item.title}
                          </span>

                          {!collapsed &&
                            (reportsOpen ? (
                              <ChevronDown size={16} />
                            ) : (
                              <ChevronRight size={16} />
                            ))}
                        </button>

                        {!collapsed && reportsOpen && (
                          <div className="ml-4 mt-2 space-y-1  pl-3">
                            {item.children.map((child) => {
                              const ChildIcon = child.icon;

                              return (
                                <NavLink
                                  key={child.path}
                                  to={child.path}
                                  onClick={() => setMobileOpen(false)}
                                  title={child.title}
                                  className={linkClass}
                                >
                                  <ChildIcon size={18} className="shrink-0" />
                                  <span>{child.title}</span>
                                </NavLink>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.title : undefined}
                      className={linkClass}
                    >
                      <Icon size={20} className="shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
