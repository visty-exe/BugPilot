import { FolderKanban, Bug, GitBranch, CheckCircle2 } from "lucide-react";
const stats = [
  { title: "Total Projects", value: 0, icon: FolderKanban },
  { title: "Open Issues", value: 0, icon: Bug },
  { title: "Repositories", value: 0, icon: GitBranch },
  { title: "Resolved Issues", value: 0, icon: CheckCircle2 },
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
    </div>
  );
};

export default Dashboard;
