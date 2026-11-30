import { NavLink } from "react-router-dom";
import {
  Bug,
  LayoutDashboard,
  FolderKanban,
  GitBranch,
  Bot,
  BarChart3,
  Settings,
  CircleHelp,
  Plus,
  ChevronDown,
  Layers,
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
      { name: "Analytics", path: "/analytics", icon: BarChart3 },
    ],
  },
];

const Sidebar = () => {
  return (
    <>
      <aside className="fixed left-0 top-0 h-screen w-64 bg-bp-navy text-bp-white">
        {/* Logo Section */}
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex size-10 bg-bp-slate rounded-xl items-center justify-center">
            <Bug size={23} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">BugPilot</h1>
            <p className="text-xs text-white/50">Developer Workspace</p>
          </div>
        </div>

        {/* Workspace Selector */}
        <div className="py-5 px-4">
          <button className="flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-3 transition hover:bg-white/5">
            <div className="flex items-center gap-3">
              <div className=" flex items-center rounded-lg justify-center size-9 bg-bp-plum">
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
      </aside>
    </>
  );
};

export default Sidebar;
