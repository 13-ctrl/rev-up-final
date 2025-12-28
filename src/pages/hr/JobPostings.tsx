import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import JobPostingCard from "@/components/hr-dashboard/JobPostingCard";

const allJobPostings = [
  {
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "full-time" as const,
    salary: "$150k - $180k",
    applicants: 45,
    postedDate: "2 days ago",
    status: "active" as const,
  },
  {
    title: "Full Stack Engineer",
    department: "Engineering",
    location: "Remote",
    type: "remote" as const,
    salary: "$130k - $160k",
    applicants: 78,
    postedDate: "5 days ago",
    status: "active" as const,
  },
  {
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Austin, TX",
    type: "full-time" as const,
    salary: "$140k - $170k",
    applicants: 32,
    postedDate: "1 week ago",
    status: "active" as const,
  },
  {
    title: "UI/UX Designer",
    department: "Design",
    location: "New York, NY",
    type: "full-time" as const,
    salary: "$120k - $150k",
    applicants: 56,
    postedDate: "3 days ago",
    status: "paused" as const,
  },
  {
    title: "Product Manager",
    department: "Product",
    location: "Seattle, WA",
    type: "full-time" as const,
    salary: "$160k - $190k",
    applicants: 23,
    postedDate: "1 day ago",
    status: "active" as const,
  },
  {
    title: "Data Analyst",
    department: "Analytics",
    location: "Boston, MA",
    type: "contract" as const,
    salary: "$80 - $100/hr",
    applicants: 18,
    postedDate: "2 weeks ago",
    status: "closed" as const,
  },
];

const statusFilters = ["All", "Active", "Paused", "Closed"];
const departmentFilters = ["All", "Engineering", "Design", "Product", "Infrastructure", "Analytics"];

const JobPostings = () => {
  const [activeStatus, setActiveStatus] = useState("All");
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPostings = allJobPostings.filter((posting) => {
    const matchesStatus = activeStatus === "All" || posting.status.toLowerCase() === activeStatus.toLowerCase();
    const matchesDepartment = activeDepartment === "All" || posting.department === activeDepartment;
    const matchesSearch = posting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      posting.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesDepartment && matchesSearch;
  });

  const totalApplicants = filteredPostings.reduce((acc, p) => acc + p.applicants, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Job Postings
          </h2>
          <p className="text-muted-foreground">
            {filteredPostings.length} postings · {totalApplicants} total applicants
          </p>
        </div>
        <Button variant="hero" className="gap-2">
          <Plus className="h-4 w-4" />
          Create New Job
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Jobs", value: allJobPostings.filter(j => j.status === "active").length, color: "text-teal" },
          { label: "Paused Jobs", value: allJobPostings.filter(j => j.status === "paused").length, color: "text-yellow-400" },
          { label: "Closed Jobs", value: allJobPostings.filter(j => j.status === "closed").length, color: "text-muted-foreground" },
          { label: "Total Applicants", value: allJobPostings.reduce((acc, p) => acc + p.applicants, 0), color: "text-accent" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-4 text-center">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search job postings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border"
          />
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground mr-2 self-center">Status:</span>
          {statusFilters.map((filter) => (
            <Badge
              key={filter}
              variant={activeStatus === filter ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${
                activeStatus === filter
                  ? "bg-teal text-white hover:bg-teal-light"
                  : "hover:bg-secondary"
              }`}
              onClick={() => setActiveStatus(filter)}
            >
              {filter}
            </Badge>
          ))}
        </div>

        {/* Department Filters */}
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground mr-2 self-center">Department:</span>
          {departmentFilters.map((filter) => (
            <Badge
              key={filter}
              variant={activeDepartment === filter ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${
                activeDepartment === filter
                  ? "bg-navy text-white hover:bg-navy-light"
                  : "hover:bg-secondary"
              }`}
              onClick={() => setActiveDepartment(filter)}
            >
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      {/* Job Postings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredPostings.map((posting) => (
          <JobPostingCard key={posting.title} {...posting} />
        ))}
      </div>

      {filteredPostings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No job postings found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default JobPostings;
