import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const Analytics = () => {
  const issueData = [
    { month: "Jan", reported: 12, resolved: 7 },
    { month: "Feb", reported: 18, resolved: 12 },
    { month: "Mar", reported: 14, resolved: 11 },
    { month: "Apr", reported: 22, resolved: 17 },
  ];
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

          <p className="text-sm text-bp-slate">Chart will appear here.</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={issueData}>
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
              <Tooltip />
              <Legend />
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5E7EB"
              />
              <Line
                dot={{ r: 4 }}
                type="monotone"
                dataKey="reported"
                stroke="#5D737E"
                strokeWidth={2}
              />
              <Line
                dot={{ r: 4 }}
                type="monotone"
                dataKey="resolved"
                stroke="#02111B"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
