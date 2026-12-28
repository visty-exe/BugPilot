
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";

const Analytics = () => {
  const { mockIssues, projects } = useContext(ProjectContext);

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const monthlyCounts = new Array(12).fill(0);
  const resolvedCounts = new Array(12).fill(0);

  mockIssues.forEach((issue) => {
    const monthIndex = new Date(issue.createdAt).getMonth();

    monthlyCounts[monthIndex]++;

    if (issue.status === "Resolved") {
      resolvedCounts[monthIndex]++;
    }
  });

  const chartData = months.map((month, index) => ({
    month,
    reported: monthlyCounts[index],
    resolved: resolvedCounts[index],
  }));

  const priorities = ["Critical", "High", "Medium", "Low"];

  const priorityData = priorities.map((priority) => ({
    name: priority,
    value: mockIssues.filter((issue) => issue.priority === priority).length,
  }));

  const priorityColors: Record<string, string> = {
    Critical: "#02111B",
    High: "#3F4045",
    Medium: "#5D737E",
    Low: "#A7B7C0",
  };

  const projectData = projects.map((project) => ({
    name: project.name,
    total: mockIssues.filter(
      (issue) => issue.project === project.name
    ).length,
    resolved: mockIssues.filter(
      (issue) =>
        issue.project === project.name &&
        issue.status === "Resolved"
    ).length,
  }));

  const totalResolved = mockIssues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  const resolutionRate =
    mockIssues.length > 0
      ? Math.round((totalResolved / mockIssues.length) * 100)
      : 0;

  const remainingIssues = mockIssues.length - totalResolved;

  const averageIssues =
    projects.length > 0
      ? (mockIssues.length / projects.length).toFixed(1)
      : "0.0";

  const highestIssueProject = projectData.reduce(
    (highest, project) =>
      project.total > highest.total ? project : highest,
    { name: "No projects", total: 0, resolved: 0 }
  );

  const hasReportedIssues = highestIssueProject.total > 0;

  const totalIssues = mockIssues.length;

  const activeIssues = mockIssues.filter(
    (issue) => issue.status !== "Resolved"
  ).length;

  const currentMonth = new Date().getMonth();
  const previousMonth = (currentMonth + 11) % 12;

  const currentMonthIssues = monthlyCounts[currentMonth];
  const previousMonthIssues = monthlyCounts[previousMonth];

  const issueGrowth =
    previousMonthIssues > 0
      ? Math.round(
          ((currentMonthIssues - previousMonthIssues) /
            previousMonthIssues) *
            100
        )
      : null;

  const hasIssues = mockIssues.length > 0;

  return (
    <div className="p-3 space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-semibold text-lg text-bp-navy">
          Analytics
        </h2>
        <p className="text-sm text-bp-charcoal tracking-tight">
          Track project performance, issue trends, and development progress.
        </p>
      </div>

      <hr className="text-gray-200" />

      {/* Overview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg text-bp-navy">
            Overview
          </h2>
          <span className="text-sm tracking-tight text-white bg-bp-navy flex items-center rounded-full px-3 py-1">
            All Time
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {/* Total Issues */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Total Issues
            </p>
            <h2 className="text-2xl font-semibold">
              {totalIssues}
            </h2>
            <p className="text-sm tracking-tight text-bp-slate">
              {issueGrowth === null
                ? "No comparison data"
                : issueGrowth === 0
                  ? "– 0% vs last month"
                  : `${issueGrowth > 0 ? "↑" : "↓"} ${Math.abs(issueGrowth)}% vs last month`}
            </p>
          </div>

          {/* Resolved Issues */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Resolved Issues
            </p>
            <h2 className="text-2xl font-semibold">
              {totalResolved}
            </h2>
            <p className="text-sm text-bp-slate tracking-tight">
              Resolved across all projects
            </p>
          </div>

          {/* Active Issues */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Active Issues
            </p>
            <h2 className="text-2xl font-semibold">
              {activeIssues}
            </h2>
            <p className="text-sm tracking-tight">
              Currently pending
            </p>
          </div>

          {/* Resolution Rate */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Resolution Rate
            </p>
            <h2 className="text-2xl font-semibold">
              {resolutionRate}%
            </h2>
            <p className="text-sm text-bp-slate tracking-tight">
              Overall issue resolution percentage
            </p>
          </div>
        </div>
      </div>

      <hr className="text-gray-200" />

      {/* Issue Activity */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg text-bp-navy">
          Issue Activity
        </h2>

        <div className="p-3 space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Issues reported and resolved
            </p>
            <span className="text-sm tracking-tight text-white bg-bp-navy flex items-center rounded-full px-3 py-1">
              Monthly
            </span>
          </div>

          <div className="h-[300px] w-full">
            {hasIssues ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "#5D737E" }}
                    tickLine={false}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#5D737E" }}
                    allowDecimals={false}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #E5E7EB",
                      fontSize: "12px",
                      backgroundColor: "#FCFCFC",
                    }}
                  />

                  <Legend
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{
                      fontSize: "12px",
                      paddingTop: "16px",
                    }}
                  />

                  <Line
                    name="Reported"
                    activeDot={{ r: 6 }}
                    dot={{ r: 4 }}
                    type="monotone"
                    dataKey="reported"
                    stroke="#5D737E"
                    strokeWidth={2}
                  />

                  <Line
                    name="Resolved"
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    type="monotone"
                    dataKey="resolved"
                    stroke="#02111B"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-bp-slate">
                No issue activity available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Issue Priority Distribution */}
      <div className="bg-bp-white rounded-xl p-5 space-y-5">
        <div>
          <h2 className="font-semibold text-bp-navy">
            Issue Priority Distribution
          </h2>
          <p className="text-sm text-bp-slate">
            Breakdown of issues by priority
          </p>
        </div>

        <div className="h-[300px]">
          {hasIssues ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {priorityData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={priorityColors[item.name]}
                    />
                  ))}
                </Pie>

                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={24}
                  fontWeight={600}
                  fill="#02111B"
                >
                  {mockIssues.length}
                </text>

                <text
                  x="50%"
                  y="59%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={12}
                  fill="#5D737E"
                >
                  Total Issues
                </text>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FCFCFC",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-bp-slate">
              No priority data available
            </div>
          )}

          {/* Priority Legend */}
          {hasIssues && (
            <div className="flex flex-wrap justify-center gap-4">
              {priorityData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: priorityColors[item.name],
                    }}
                  />

                  <span className="text-sm text-bp-slate">
                    {item.name} ({item.value})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Performance */}
      <div className="bg-bp-white rounded-xl p-5 space-y-5">
        <div>
          <h2 className="font-semibold text-bp-navy">
            Project Performance
          </h2>
          <p className="text-sm text-bp-slate">
            Compare total and resolved issues across projects
          </p>
        </div>

        <div className="h-[300px]">
          {projectData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={projectData}
                barGap={4}
                barCategoryGap="20%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#5D737E" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#5D737E" }}
                  allowDecimals={false}
                />

                <Tooltip
                  cursor={{ fill: "#F1F5F9" }}
                  contentStyle={{
                    backgroundColor: "#FCFCFC",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  labelStyle={{
                    color: "#02111B",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                />

                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{
                    fontSize: "12px",
                    paddingTop: "16px",
                  }}
                />

                <Bar
                  radius={[4, 4, 0, 0]}
                  dataKey="total"
                  name="Total Issues"
                  fill="#5D737E"
                />

                <Bar
                  radius={[4, 4, 0, 0]}
                  dataKey="resolved"
                  name="Resolved Issues"
                  fill="#02111B"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-bp-slate">
              No project data available
            </div>
          )}
        </div>

        {/* Analytics Summary Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Resolution Rate Card */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <h3 className="text-base font-semibold text-bp-navy">
                Issue Resolution Rate
              </h3>
              <p className="mt-1 text-sm text-bp-slate">
                Track how many reported issues have been resolved
              </p>
            </div>

            <h3 className="mt-2 text-3xl font-semibold text-bp-navy">
              {resolutionRate}%
            </h3>

            <p className="mt-2 text-sm text-bp-slate">
              {totalResolved} of {mockIssues.length} issues resolved
            </p>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-bp-navy transition-all duration-500"
                style={{ width: `${resolutionRate}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-bp-slate">
              <span>0%</span>
              <span>100%</span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="text-sm text-bp-slate">
                Remaining Issues
              </span>
              <span className="text-sm font-semibold text-bp-navy">
                {remainingIssues}
              </span>
            </div>
          </div>

          {/* Average Issues Card */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <h3 className="text-base font-semibold text-bp-navy">
                Average Issues per Project
              </h3>
              <p className="mt-1 text-sm text-bp-slate">
                Understand the average issue count across projects
              </p>
            </div>

            <h3 className="mt-2 text-3xl font-semibold text-bp-navy">
              {averageIssues}
            </h3>

            <p className="mt-2 text-sm text-bp-slate">
              {mockIssues.length} issues across {projects.length} projects
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="text-sm text-bp-slate">
                Most reported issues
              </span>

              <span className="text-sm font-semibold text-bp-navy">
                {hasReportedIssues
                  ? `${highestIssueProject.name} (${highestIssueProject.total})`
                  : "No issues reported"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
