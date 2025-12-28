import { Calendar, Clock, Video, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Interview {
  id: number;
  company: string;
  position: string;
  date: string;
  time: string;
  type: "video" | "onsite";
}

const mockInterviews: Interview[] = [
  {
    id: 1,
    company: "TechCorp Inc",
    position: "Senior React Developer",
    date: "Dec 15, 2025",
    time: "10:00 AM",
    type: "video",
  },
  {
    id: 2,
    company: "StartupXYZ",
    position: "Full Stack Engineer",
    date: "Dec 18, 2025",
    time: "2:30 PM",
    type: "onsite",
  },
  {
    id: 3,
    company: "InnovateLabs",
    position: "Frontend Lead",
    date: "Dec 20, 2025",
    time: "11:00 AM",
    type: "video",
  },
];

const UpcomingInterviews = () => {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-semibold text-lg text-foreground">
          Upcoming Interviews
        </h2>
        <Button variant="ghost" size="sm" className="text-teal">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {mockInterviews.map((interview) => (
          <div
            key={interview.id}
            className="p-4 rounded-lg bg-secondary/30 border border-border hover:border-teal/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-foreground">{interview.position}</h3>
                <p className="text-sm text-muted-foreground">{interview.company}</p>
              </div>
              <div className={`p-2 rounded-lg ${interview.type === 'video' ? 'bg-teal/10 text-teal' : 'bg-amber-500/10 text-amber-500'}`}>
                {interview.type === "video" ? (
                  <Video className="h-4 w-4" />
                ) : (
                  <MapPin className="h-4 w-4" />
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {interview.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {interview.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingInterviews;
