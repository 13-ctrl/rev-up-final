import { MapPin, Clock, DollarSign, Building2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  posted: string;
  tags: string[];
  saved?: boolean;
  matchScore?: number;
}

const JobCard = ({
  title,
  company,
  location,
  salary,
  type,
  posted,
  tags,
  saved = false,
  matchScore,
}: JobCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-teal/50 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal/20 to-teal/5 flex items-center justify-center">
            <Building2 className="h-6 w-6 text-teal" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-teal transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm">{company}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {matchScore && (
            <Badge variant="secondary" className="bg-teal/10 text-teal border-teal/20">
              {matchScore}% Match
            </Badge>
          )}
          <button className={`p-2 rounded-lg transition-colors ${saved ? 'text-teal' : 'text-muted-foreground hover:text-teal'}`}>
            <Bookmark className="h-5 w-5" fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {location}
        </span>
        <span className="flex items-center gap-1">
          <DollarSign className="h-4 w-4" />
          {salary}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          {type}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, idx) => (
          <Badge key={idx} variant="outline" className="border-border text-muted-foreground">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-sm text-muted-foreground">Posted {posted}</span>
        <Button variant="hero" size="sm">
          Apply Now
        </Button>
      </div>
    </div>
  );
};

export default JobCard;
