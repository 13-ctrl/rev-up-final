import { MapPin, Briefcase, Star, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CandidateCardProps {
  name: string;
  role: string;
  location: string;
  experience: string;
  skills: string[];
  rating: number;
  status: "new" | "reviewing" | "interviewed" | "offered" | "rejected";
  avatar?: string;
}

const statusConfig = {
  new: { label: "New", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  reviewing: { label: "Reviewing", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  interviewed: { label: "Interviewed", className: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  offered: { label: "Offered", className: "bg-teal/20 text-teal border-teal/30" },
  rejected: { label: "Rejected", className: "bg-red-500/20 text-red-400 border-red-500/30" },
};

const CandidateCard = ({
  name,
  role,
  location,
  experience,
  skills,
  rating,
  status,
  avatar,
}: CandidateCardProps) => {
  const statusStyle = statusConfig[status];

  return (
    <div className="group bg-card border border-border rounded-xl p-5 hover:border-teal/50 hover:shadow-lg hover:shadow-teal/5 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {avatar ? (
            <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal to-teal-light flex items-center justify-center text-white font-bold text-lg">
              {name.split(" ").map(n => n[0]).join("")}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-teal transition-colors">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
        <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {location}
        </span>
        <span className="flex items-center gap-1">
          <Briefcase className="h-4 w-4" />
          {experience}
        </span>
        <span className="flex items-center gap-1">
          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          {rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {skills.slice(0, 4).map((skill) => (
          <Badge key={skill} variant="secondary" className="bg-secondary/50 text-xs">
            {skill}
          </Badge>
        ))}
        {skills.length > 4 && (
          <Badge variant="secondary" className="bg-secondary/50 text-xs">
            +{skills.length - 4}
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Badge className={statusStyle.className}>
          {statusStyle.label}
        </Badge>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            View Profile
          </Button>
          <Button variant="hero" size="sm">
            Schedule Interview
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;