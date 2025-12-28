import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, Clock, Target, ArrowUp, ArrowDown } from "lucide-react";

const hiringFunnelData = [
  { stage: "Applications", count: 450 },
  { stage: "Screening", count: 280 },
  { stage: "Phone Interview", count: 120 },
  { stage: "Technical", count: 65 },
  { stage: "Final Round", count: 28 },
  { stage: "Offers", count: 12 },
];

const monthlyHiresData = [
  { month: "Jan", hires: 5 },
  { month: "Feb", hires: 8 },
  { month: "Mar", hires: 6 },
  { month: "Apr", hires: 12 },
  { month: "May", hires: 9 },
  { month: "Jun", hires: 15 },
  { month: "Jul", hires: 11 },
  { month: "Aug", hires: 14 },
  { month: "Sep", hires: 18 },
  { month: "Oct", hires: 16 },
  { month: "Nov", hires: 20 },
  { month: "Dec", hires: 8 },
];

const sourceData = [
  { name: "LinkedIn", value: 35, color: "#14B8A6" },
  { name: "Referrals", value: 25, color: "#F97316" },
  { name: "Job Boards", value: 20, color: "#8B5CF6" },
  { name: "Career Site", value: 15, color: "#3B82F6" },
  { name: "Other", value: 5, color: "#6B7280" },
];

const departmentData = [
  { dept: "Engineering", openings: 12, filled: 8 },
  { dept: "Design", openings: 5, filled: 4 },
  { dept: "Product", openings: 4, filled: 2 },
  { dept: "Marketing", openings: 3, filled: 3 },
  { dept: "Sales", openings: 6, filled: 4 },
];

const Analytics = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Hiring Analytics
        </h2>
        <p className="text-muted-foreground">
          Track your recruitment performance and metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Time to Hire", value: "18 days", change: -15, icon: Clock, positive: true },
          { title: "Offer Acceptance", value: "85%", change: 5, icon: Target, positive: true },
          { title: "Quality of Hire", value: "4.2/5", change: 8, icon: TrendingUp, positive: true },
          { title: "Cost per Hire", value: "$4,200", change: -10, icon: Users, positive: true },
        ].map((metric) => (
          <div key={metric.title} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 rounded-lg bg-teal/10">
                <metric.icon className="h-5 w-5 text-teal" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                metric.positive ? "text-teal" : "text-red-400"
              }`}>
                {metric.change > 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.title}</p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hiring Funnel */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6">Hiring Funnel</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hiringFunnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="stage" type="category" width={100} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Bar dataKey="count" fill="#14B8A6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Hires Trend */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6">Monthly Hires Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyHiresData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Line
                type="monotone"
                dataKey="hires"
                stroke="#14B8A6"
                strokeWidth={3}
                dot={{ fill: "#14B8A6", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#14B8A6" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Source Distribution */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6">Candidate Sources</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={sourceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {sourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-4">
            {sourceData.map((source) => (
              <div key={source.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                <span className="text-xs text-muted-foreground">{source.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Breakdown */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6">Department Hiring Progress</h3>
          <div className="space-y-4">
            {departmentData.map((dept) => {
              const percentage = (dept.filled / dept.openings) * 100;
              return (
                <div key={dept.dept}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{dept.dept}</span>
                    <span className="text-sm text-muted-foreground">
                      {dept.filled}/{dept.openings} positions filled
                    </span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal to-teal-light rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
