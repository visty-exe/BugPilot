
import { NavLink } from "react-router-dom";
import {
  Bug,
  Layers,
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  GitBranch,
  Bot,
  ChartNoAxesColumn,
  Settings,
  CircleHelp,
} from "lucide-react";

const navigation = [
  {
    title: "Workspace",
    items: [
      { name: "Overview", path: "/", icon: LayoutDashboard },
      { name: "Projects", path: "/projects", icon: FolderKanban },
      { name: "Issues", path: "/issues", icon: Bug },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Repositories", path: "/repositories", icon: GitBranch },
      { name: "AI Debugger", path: "/debugger", icon: Bot },
      { name: "Analytics", path: "/analytics", icon: ChartNoAxesColumn },
    ],
  },
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-bp-navy text-bp-white">

      {/* Logo Section */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-bp-slate">
          <Bug size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">BugPilot</h1>
          <p className="text-xs text-white/50">Developer Workspace</p>
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="shrink-0 px-4 py-5">
        <button className="flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-3 transition hover:bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-bp-plum">
              <Layers size={19} />
            </div>

            <div className="text-left">
              <p className="text-sm font-medium">My Workspace</p>
              <p className="text-xs text-white/50">Free Plan</p>
            </div>
          </div>

          <ChevronDown size={16} className="text-white/50" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-2">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                        isActive
                          ? "bg-bp-slate text-bp-white"
                          : "text-white/65 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="shrink-0 border-t border-white/10 px-4 py-4">

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
              isActive
                ? "bg-bp-slate text-bp-white"
                : "text-white/65 hover:bg-white/5 hover:text-white"
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>

        <button className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white">
          <CircleHelp size={18} />
          Help & Support
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;
