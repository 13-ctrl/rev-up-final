import { Briefcase, Calendar, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import StatsCard from "@/components/dashboard/StatsCard";
import JobCard from "@/components/dashboard/JobCard";
import UpcomingInterviews from "@/components/dashboard/UpcomingInterviews";

const mockJobs = [
  {
    title: "Senior React Developer",
    company: "TechCorp Inc",
    location: "San Francisco, CA",
    salary: "$150k - $180k",
    type: "Full-time",
    posted: "2 days ago",
    tags: ["React", "TypeScript", "Node.js"],
    matchScore: 95,
  },
  {
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "Remote",
    salary: "$120k - $150k",
    type: "Full-time",
    posted: "1 day ago",
    tags: ["React", "Python", "AWS"],
    matchScore: 88,
  },
];

const DashboardHome = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-navy via-navy-dark to-navy rounded-2xl p-8 text-white">
        <h1 className="text-2xl font-heading font-bold mb-2">
          Welcome back, John! 👋
        </h1>
        <p className="text-navy-light mb-4">
          You have 3 new job matches and 2 upcoming interviews this week.
        </p>
        <Button variant="hero" size="sm" asChild>
          <Link to="/dashboard/jobs">
            View Matches
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Job Applications"
          value={24}
          change="+3 this week"
          changeType="positive"
          icon={Briefcase}
        />
        <StatsCard
          title="Interviews Scheduled"
          value={5}
          change="2 upcoming"
          changeType="neutral"
          icon={Calendar}
        />
        <StatsCard
          title="Profile Views"
          value={142}
          change="+18% from last week"
          changeType="positive"
          icon={TrendingUp}
        />
        <StatsCard
          title="Recruiter Contacts"
          value={8}
          change="3 new messages"
          changeType="positive"
          icon={Users}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Jobs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-semibold text-lg text-foreground">
              Recommended Jobs
            </h2>
            <Button variant="ghost" size="sm" className="text-teal" asChild>
              <Link to="/dashboard/jobs">View All</Link>
            </Button>
          </div>
          {mockJobs.map((job, idx) => (
            <JobCard key={idx} {...job} />
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <UpcomingInterviews />

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-heading font-semibold text-lg text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/dashboard/profile">
                  Update Resume
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/dashboard/schedule">
                  Manage Schedule
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/dashboard/chat">
                  Ask AI Assistant
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
