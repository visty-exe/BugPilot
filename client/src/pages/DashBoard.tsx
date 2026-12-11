import { FolderKanban, Bug, GitBranch, CheckCircle2 } from "lucide-react";
const stats = [
  { title: "Total Projects", value: 0, icon: FolderKanban },
  { title: "Open Issues", value: 0, icon: Bug },
  { title: "Repositories", value: 0, icon: GitBranch },
  { title: "Resolved Issues", value: 0, icon: CheckCircle2 },
];

const recentActivity = [
  {
    title: "Project created",
    description: "BugPilot project was created.",
    time: "10 minutes ago",
  },
  {
    title: "New issue reported",
    description: "Login button not responding was reported in BugPilot.",
    time: "30 minutes ago",
  },
  {
    title: "Repository connected",
    description: "GitHub repository visty-exe/BugPilot was connected.",
    time: "1 hour ago",
  },
];

const Dashboard = () => {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-bp-navy">Overview</h1>

        <p className="mt-1 text-sm text-bp-charcoal">
          Welcome to your BugPilot workspace.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-bp-slate/50 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <Icon size={20} className="text-bp-slate" />
              </div>
              <h2 className="mt-4 text-3xl font-semibold text-bp-navy">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>
      {/* Recent Activity + Quick Actions */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity - 2/3 width */}
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-bp-navy font-bold text-2xl">Recent Activity</h2>

          {recentActivity.map((recent) => (
            <div
              key={recent.title}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-bp-slate/50 hover:shadow-sm"
            >
              <h3 className="font-semibold text-lg tracking-tight text-bp-navy">
                {recent.title}
              </h3>

              <p className="mt-1 text-sm text-bp-charcoal">
                {recent.description}
              </p>

              <p className="mt-2 text-xs text-gray-500">{recent.time}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions - 1/3 width */}
        <div className="pt-1">
          <div className=" rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 text-lg font-bold text-bp-navy">
              Quick Actions
            </h2>

            <div className="space-y-3">
              <button className="w-full rounded-lg bg-bp-navy px-4 py-3 text-sm font-medium text-white transition hover:bg-bp-slate">
                Create Project
              </button>

              <button className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50">
                Report an Issue
              </button>

              <button className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50">
                Connect Repository
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
