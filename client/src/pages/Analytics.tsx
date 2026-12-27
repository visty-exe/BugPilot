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
} from "recharts";
import { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";
const Analytics = () => {
  const { mockIssues } = useContext(ProjectContext);

  const monthIndex = new Date(mockIssues[0].createdAt).getMonth();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  // console.log(months[monthIndex]);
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
    month: month,
    reported: monthlyCounts[index],
    resolved: resolvedCounts[index],
  }));

  const priorities = ["Critical", "High", "Medium", "Low"];
  const priorityData = priorities.map((priority) => ({
    name: priority,
    value: mockIssues.filter((issue) => issue.priority === priority).length,
  }));

  return (
    <div className="p-3 space-y-6">
      <div>
        <h2 className="font-semibold text-lg text-bp-navy">Analytics</h2>
        <p className="text-sm text-bp-charcoal tracking-tight">
          Track project performance, issue trends, and development progress.
        </p>
      </div>

      <hr className="text-gray-200" />

      {/* Overview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg text-bp-navy">Overview</h2>
          <span className="text-sm tracking-tight text-white bg-bp-navy flex items-center rounded-full px-3 py-1">
            Last 30 Days
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Total Issues
            </p>
            <h2 className="text-2xl font-semibold">48</h2>
            <p className="text-sm text-green-800 tracking-tight">
              ↑ 12% vs last month
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Resolved Issues
            </p>
            <h2 className="text-2xl font-semibold">32</h2>
            <p className="text-sm text-green-800 tracking-tight">
              ↑ 8% vs last month
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Open Issues
            </p>
            <h2 className="text-2xl font-semibold">12</h2>
            <p className="text-sm tracking-tight">Currently pending</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Resolution Rate
            </p>
            <h2 className="text-2xl font-semibold">67%</h2>
            <p className="text-sm text-green-800 tracking-tight">
              ↑ 5% vs last month
            </p>
          </div>
        </div>
      </div>

      <hr className="text-gray-200" />

      {/* Issue Activity */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg text-bp-navy">Issue Activity</h2>

        <div className="p-3 space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-bp-charcoal tracking-tight">
              Issues reported and resolved
            </p>
            <span className="text-sm tracking-tight text-white bg-bp-navy flex items-center rounded-full px-3 py-1">
              Monthly
            </span>
          </div>

          {/* <p className="text-sm text-bp-slate">Chart will appear here.</p> */}
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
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
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5E7EB"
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
        </div>
      </div>

      <div className="bg-bp-white rounded-xl p-5 space-y-5">
        <div>
          <h2 className="font-semibold text-bp-navy">
            Issue Priority Distribution
          </h2>

          <p className="text-sm text-bp-slate">
            Breakdown of issues by priority
          </p>
        </div>

        <div className="h-[300px]">{/* PieChart will go here */}</div>
      </div>
    </div>
  );
};

export default Analytics;
