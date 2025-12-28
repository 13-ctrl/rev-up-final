import { Calendar, Clock, Video, MapPin, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Interview {
  id: string;
  candidateName: string;
  candidateRole: string;
  date: string;
  time: string;
  type: "video" | "in-person";
  status: "upcoming" | "in-progress" | "completed" | "cancelled";
}

const statusConfig = {
  upcoming: { label: "Upcoming", className: "bg-blue-500/20 text-blue-400" },
  "in-progress": { label: "In Progress", className: "bg-teal/20 text-teal" },
  completed: { label: "Completed", className: "bg-muted text-muted-foreground" },
  cancelled: { label: "Cancelled", className: "bg-red-500/20 text-red-400" },
};

const mockInterviews: Interview[] = [
  {
    id: "1",
    candidateName: "Alex Chen",
    candidateRole: "Senior Frontend Developer",
    date: "Today",
    time: "2:00 PM",
    type: "video",
    status: "upcoming",
  },
  {
    id: "2",
    candidateName: "Maria Garcia",
    candidateRole: "Full Stack Engineer",
    date: "Today",
    time: "4:30 PM",
    type: "video",
    status: "upcoming",
  },
  {
    id: "3",
    candidateName: "James Wilson",
    candidateRole: "DevOps Engineer",
    date: "Tomorrow",
    time: "10:00 AM",
    type: "in-person",
    status: "upcoming",
  },
  {
    id: "4",
    candidateName: "Sophie Brown",
    candidateRole: "UI/UX Designer",
    date: "Tomorrow",
    time: "2:00 PM",
    type: "video",
    status: "upcoming",
  },
];

const InterviewSchedule = () => {
  return (
    <div className="bg-card border border-border rounded-xl">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal/10">
            <Calendar className="h-5 w-5 text-teal" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Upcoming Interviews</h3>
            <p className="text-sm text-muted-foreground">Next 48 hours</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-teal">
          View All
        </Button>
      </div>

      <div className="divide-y divide-border">
        {mockInterviews.map((interview) => (
          <div
            key={interview.id}
            className="p-4 hover:bg-secondary/30 transition-colors group"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center text-white font-bold text-sm">
                  {interview.candidateName.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-medium text-foreground group-hover:text-teal transition-colors">
                    {interview.candidateName}
                  </h4>
                  <p className="text-sm text-muted-foreground">{interview.candidateRole}</p>
                </div>
              </div>
              <button className="p-1 text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-4 ml-13 pl-13">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {interview.date}, {interview.time}
                </span>
                <span className="flex items-center gap-1">
                  {interview.type === "video" ? (
                    <Video className="h-4 w-4 text-teal" />
                  ) : (
                    <MapPin className="h-4 w-4 text-teal" />
                  )}
                  {interview.type === "video" ? "Video Call" : "In Person"}
                </span>
              </div>
              <Badge className={statusConfig[interview.status].className}>
                {statusConfig[interview.status].label}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewSchedule;
