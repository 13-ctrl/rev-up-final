import { useState } from "react";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import JobCard from "@/components/dashboard/JobCard";

const allJobs = [
  {
    title: "Senior React Developer",
    company: "TechCorp Inc",
    location: "San Francisco, CA",
    salary: "$150k - $180k",
    type: "Full-time",
    posted: "2 days ago",
    tags: ["React", "TypeScript", "Node.js"],
    matchScore: 95,
    saved: true,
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
  {
    title: "Frontend Lead",
    company: "InnovateLabs",
    location: "New York, NY",
    salary: "$160k - $200k",
    type: "Full-time",
    posted: "3 days ago",
    tags: ["React", "Vue", "Team Lead"],
    matchScore: 82,
  },
  {
    title: "React Native Developer",
    company: "MobileFirst",
    location: "Austin, TX",
    salary: "$130k - $160k",
    type: "Full-time",
    posted: "5 days ago",
    tags: ["React Native", "iOS", "Android"],
    matchScore: 78,
  },
  {
    title: "Software Engineer II",
    company: "BigTech Co",
    location: "Seattle, WA",
    salary: "$140k - $170k",
    type: "Full-time",
    posted: "1 week ago",
    tags: ["React", "Java", "Microservices"],
    matchScore: 75,
  },
];

const filters = ["All Jobs", "Best Matches", "Remote", "Full-time", "Saved"];

const Jobs = () => {
  const [activeFilter, setActiveFilter] = useState("All Jobs");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search jobs, companies, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-secondary/50 border-border"
            />
          </div>
          <Button variant="outline" className="h-12 gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Advanced Filters
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-teal text-white"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing <span className="font-medium text-foreground">{allJobs.length}</span> jobs
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select className="bg-secondary/50 border border-border rounded-lg px-3 py-1.5 text-sm text-foreground">
            <option>Best Match</option>
            <option>Most Recent</option>
            <option>Highest Salary</option>
          </select>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {allJobs.map((job, idx) => (
          <JobCard key={idx} {...job} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-4">
        <Button variant="outline" size="lg">
          Load More Jobs
        </Button>
      </div>
    </div>
  );
};

export default Jobs;
