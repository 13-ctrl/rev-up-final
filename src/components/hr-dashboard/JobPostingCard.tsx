import { MapPin, Clock, Users, DollarSign, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface JobPostingCardProps {
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote";
  salary: string;
  applicants: number;
  postedDate: string;
  status: "active" | "paused" | "closed";
}

const statusConfig = {
  active: { label: "Active", className: "bg-teal/20 text-teal border-teal/30" },
  paused: { label: "Paused", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  closed: { label: "Closed", className: "bg-muted text-muted-foreground border-border" },
};

const typeConfig = {
  "full-time": "Full Time",
  "part-time": "Part Time",
  contract: "Contract",
  remote: "Remote",
};

const JobPostingCard = ({
  title,
  department,
  location,
  type,
  salary,
  applicants,
  postedDate,
  status,
}: JobPostingCardProps) => {
  const statusStyle = statusConfig[status];

  return (
    <div className="group bg-card border border-border rounded-xl p-5 hover:border-teal/50 hover:shadow-lg hover:shadow-teal/5 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-foreground group-hover:text-teal transition-colors">
              {title}
            </h3>
            <Badge className={statusStyle.className}>
              {statusStyle.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{department}</p>
        </div>
        <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-teal" />
          {location}
        </span>
        <span className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-teal" />
          {typeConfig[type]}
        </span>
        <span className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-teal" />
          {salary}
        </span>
        <span className="flex items-center gap-2">
          <Users className="h-4 w-4 text-teal" />
          {applicants} applicants
        </span>
      </div>

      <p className="text-xs text-muted-foreground mb-4">
        Posted {postedDate}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="hero" size="sm">
          View Applicants
        </Button>
      </div>
    </div>
  );
};

export default JobPostingCard;
