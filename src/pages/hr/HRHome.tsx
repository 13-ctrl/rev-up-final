import { Users, Briefcase, Calendar, Clock, TrendingUp, UserCheck } from "lucide-react";
import HRStatsCard from "@/components/hr-dashboard/HRStatsCard";
import CandidateCard from "@/components/hr-dashboard/CandidateCard";
import InterviewSchedule from "@/components/hr-dashboard/InterviewSchedule";
import { Button } from "@/components/ui/button";

const topCandidates = [
  {
    name: "Alex Chen",
    role: "Senior Frontend Developer",
    location: "San Francisco, CA",
    experience: "5 years",
    skills: ["React", "TypeScript", "Node.js", "GraphQL", "AWS"],
    rating: 4.8,
    status: "reviewing" as const,
  },
  {
    name: "Maria Garcia",
    role: "Full Stack Engineer",
    location: "New York, NY",
    experience: "4 years",
    skills: ["Python", "Django", "React", "PostgreSQL"],
    rating: 4.6,
    status: "new" as const,
  },
];

const HRHome = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-navy via-navy-dark to-navy rounded-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
              Welcome back, Sarah! 👋
            </h2>
            <p className="text-navy-light">
              You have <span className="text-teal font-semibold">12 new candidates</span> and{" "}
              <span className="text-teal font-semibold">4 interviews</span> scheduled today.
            </p>
          </div>
          <Button variant="hero" size="lg">
            View All Tasks
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <HRStatsCard
          title="Total Candidates"
          value="1,234"
          change={12}
          icon={Users}
          iconColor="text-teal"
        />
        <HRStatsCard
          title="Active Job Posts"
          value="28"
          change={5}
          icon={Briefcase}
          iconColor="text-accent"
        />
        <HRStatsCard
          title="Interviews This Week"
          value="42"
          change={-8}
          icon={Calendar}
          iconColor="text-purple-400"
        />
        <HRStatsCard
          title="Avg. Time to Hire"
          value="18 days"
          change={-15}
          icon={Clock}
          iconColor="text-yellow-400"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Top Candidates */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-heading font-semibold text-foreground">
              Top Candidates
            </h3>
            <Button variant="ghost" className="text-teal">
              View All Candidates
            </Button>
          </div>
          <div className="grid gap-4">
            {topCandidates.map((candidate) => (
              <CandidateCard key={candidate.name} {...candidate} />
            ))}
          </div>
        </div>

        {/* Interview Schedule */}
        <div className="xl:col-span-1">
          <InterviewSchedule />
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-teal/10">
              <TrendingUp className="h-5 w-5 text-teal" />
            </div>
            <h3 className="font-semibold text-foreground">Hiring Pipeline</h3>
          </div>
          <div className="space-y-3">
            {[
              { stage: "Applied", count: 450, color: "bg-blue-400" },
              { stage: "Screening", count: 120, color: "bg-yellow-400" },
              { stage: "Interview", count: 45, color: "bg-purple-400" },
              { stage: "Offer", count: 12, color: "bg-teal" },
            ].map((item) => (
              <div key={item.stage} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-sm text-muted-foreground flex-1">{item.stage}</span>
                <span className="font-semibold text-foreground">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-accent/10">
              <UserCheck className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground">Recent Hires</h3>
          </div>
          <div className="space-y-3">
            {[
              { name: "John Smith", role: "Backend Developer", date: "2 days ago" },
              { name: "Emily Davis", role: "Product Designer", date: "5 days ago" },
              { name: "Michael Lee", role: "DevOps Engineer", date: "1 week ago" },
            ].map((hire) => (
              <div key={hire.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center text-white text-xs font-bold">
                  {hire.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{hire.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{hire.role}</p>
                </div>
                <span className="text-xs text-muted-foreground">{hire.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRHome;
