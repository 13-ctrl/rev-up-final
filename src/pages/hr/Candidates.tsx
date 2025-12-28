import { useState } from "react";
import { Search, Filter, Grid, List, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CandidateCard from "@/components/hr-dashboard/CandidateCard";

const allCandidates = [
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
  {
    name: "James Wilson",
    role: "DevOps Engineer",
    location: "Austin, TX",
    experience: "6 years",
    skills: ["Kubernetes", "Docker", "AWS", "Terraform", "CI/CD"],
    rating: 4.9,
    status: "interviewed" as const,
  },
  {
    name: "Sophie Brown",
    role: "UI/UX Designer",
    location: "Los Angeles, CA",
    experience: "3 years",
    skills: ["Figma", "Sketch", "Adobe XD", "Prototyping"],
    rating: 4.5,
    status: "new" as const,
  },
  {
    name: "David Kim",
    role: "Backend Developer",
    location: "Seattle, WA",
    experience: "7 years",
    skills: ["Java", "Spring Boot", "Microservices", "MongoDB"],
    rating: 4.7,
    status: "offered" as const,
  },
  {
    name: "Emma Thompson",
    role: "Data Scientist",
    location: "Boston, MA",
    experience: "4 years",
    skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
    rating: 4.4,
    status: "reviewing" as const,
  },
];

const statusFilters = ["All", "New", "Reviewing", "Interviewed", "Offered", "Rejected"];

const Candidates = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCandidates = allCandidates.filter((candidate) => {
    const matchesFilter = activeFilter === "All" || candidate.status.toLowerCase() === activeFilter.toLowerCase();
    const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">
            All Candidates
          </h2>
          <p className="text-muted-foreground">
            {filteredCandidates.length} candidates found
          </p>
        </div>
        <Button variant="hero">
          Import Candidates
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, role, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/50 border-border"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-teal hover:bg-teal-light" : ""}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-teal hover:bg-teal-light" : ""}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Advanced Filters</span>
            </Button>
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2 mt-4">
          {statusFilters.map((filter) => (
            <Badge
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${
                activeFilter === filter
                  ? "bg-teal text-white hover:bg-teal-light"
                  : "hover:bg-secondary"
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      {/* Candidates Grid/List */}
      <div className={viewMode === "grid" 
        ? "grid grid-cols-1 lg:grid-cols-2 gap-4" 
        : "space-y-4"
      }>
        {filteredCandidates.map((candidate) => (
          <CandidateCard key={candidate.name} {...candidate} />
        ))}
      </div>

      {filteredCandidates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No candidates found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Candidates;
