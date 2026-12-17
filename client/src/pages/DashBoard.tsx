import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProjectContext } from "../context/ProjectContext";
import { FolderKanban, Bug, GitBranch, CheckCircle2 } from "lucide-react";

const Dashboard = () => {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("Dashboard must be used within ProjectProvider");
  }

  const { projects, mockIssues } = context;
  const navigate = useNavigate();

  // Statistics
  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
    },
    {
      title: "Open Issues",
      value: mockIssues.filter((issue) => issue.status === "Open").length,
      icon: Bug,
    },
    {
      title: "Repositories",
      value: projects.filter((project) => project.repositoryUrl.trim() !== "")
        .length,
      icon: GitBranch,
    },
    {
      title: "Resolved Issues",
      value: mockIssues.filter((issue) => issue.status === "Resolved").length,
      icon: CheckCircle2,
    },
  ];

  // Recent Activity
  const recentActivity = [
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      title: "Project created",
      description: `${project.name} project was created.`,
      createdAt: project.createdAt,
    })),

    ...mockIssues.map((issue) => ({
      id: `issue-${issue.id}`,
      title: "New issue reported",
      description: `${issue.title} was reported in ${issue.project}.`,
      createdAt: issue.createdAt,
    })),
  ]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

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
        {/* Recent Activity */}
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-bp-navy">Recent Activity</h2>

          {recentActivity.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-500">No recent activity yet.</p>
            </div>
          ) : (
            recentActivity.map((recent) => (
              <div
                key={recent.id}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-bp-slate/50 hover:shadow-sm"
              >
                <h3 className="text-lg font-semibold text-bp-navy">
                  {recent.title}
                </h3>

                <p className="mt-1 text-sm text-bp-charcoal">
                  {recent.description}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {Number.isFinite(recent.createdAt)
                    ? new Date(recent.createdAt).toLocaleString("en-IN")
                    : "Date unavailable"}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Quick Actions */}
        <div className="pt-1">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 text-lg font-bold text-bp-navy">
              Quick Actions
            </h2>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="w-full cursor-pointer rounded-lg bg-bp-navy px-4 py-3 text-sm font-medium text-white transition hover:bg-bp-slate"
              >
                Create Project
              </button>

              <button
                type="button"
                onClick={() => navigate("/issues")}
                className="w-full cursor-pointer rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50"
              >
                Report an Issue
              </button>

              <button
                type="button"
                onClick={() => navigate("/repositories")}
                className="w-full cursor-pointer rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50"
              >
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
