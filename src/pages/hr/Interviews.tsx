import { useState } from "react";
import { Calendar, Clock, Video, MapPin, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Interview {
  id: string;
  candidateName: string;
  candidateRole: string;
  time: string;
  duration: string;
  type: "video" | "in-person";
  status: "scheduled" | "completed" | "cancelled";
  interviewers: string[];
}

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const mockInterviews: Record<string, Interview[]> = {
  "Mon": [
    { id: "1", candidateName: "Alex Chen", candidateRole: "Senior Frontend Developer", time: "10:00 AM", duration: "1h", type: "video", status: "scheduled", interviewers: ["Sarah Wilson", "Mike Brown"] },
    { id: "2", candidateName: "Maria Garcia", candidateRole: "Full Stack Engineer", time: "2:00 PM", duration: "1h", type: "video", status: "scheduled", interviewers: ["Sarah Wilson"] },
  ],
  "Tue": [
    { id: "3", candidateName: "James Wilson", candidateRole: "DevOps Engineer", time: "11:00 AM", duration: "1h 30m", type: "in-person", status: "scheduled", interviewers: ["Sarah Wilson", "Tom Lee"] },
  ],
  "Wed": [
    { id: "4", candidateName: "Sophie Brown", candidateRole: "UI/UX Designer", time: "9:00 AM", duration: "1h", type: "video", status: "scheduled", interviewers: ["Sarah Wilson"] },
    { id: "5", candidateName: "David Kim", candidateRole: "Backend Developer", time: "3:00 PM", duration: "1h", type: "video", status: "scheduled", interviewers: ["Sarah Wilson", "Mike Brown"] },
  ],
  "Thu": [],
  "Fri": [
    { id: "6", candidateName: "Emma Thompson", candidateRole: "Data Scientist", time: "10:00 AM", duration: "1h", type: "in-person", status: "scheduled", interviewers: ["Sarah Wilson"] },
  ],
};

const Interviews = () => {
  const [currentWeek, setCurrentWeek] = useState("Dec 9 - 13, 2024");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Interview Schedule
          </h2>
          <p className="text-muted-foreground">
            Manage and schedule candidate interviews
          </p>
        </div>
        <Button variant="hero" className="gap-2">
          <Plus className="h-4 w-4" />
          Schedule Interview
        </Button>
      </div>

      {/* Week Navigation */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-teal" />
            <span className="font-semibold text-foreground">{currentWeek}</span>
          </div>
          <Button variant="ghost" size="icon">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Days Header */}
        <div className="grid grid-cols-5 border-b border-border">
          {weekDays.map((day, idx) => (
            <div
              key={day}
              className={`p-4 text-center border-r border-border last:border-r-0 ${
                idx === 0 ? "bg-teal/10" : ""
              }`}
            >
              <p className="font-semibold text-foreground">{day}</p>
              <p className="text-sm text-muted-foreground">Dec {9 + idx}</p>
              <p className="text-xs text-teal mt-1">
                {mockInterviews[day]?.length || 0} interviews
              </p>
            </div>
          ))}
        </div>

        {/* Interview Slots */}
        <div className="grid grid-cols-5 min-h-[400px]">
          {weekDays.map((day) => (
            <div
              key={day}
              className="border-r border-border last:border-r-0 p-2 space-y-2"
            >
              {mockInterviews[day]?.map((interview) => (
                <div
                  key={interview.id}
                  className="bg-gradient-to-br from-navy/80 to-navy-dark rounded-lg p-3 cursor-pointer hover:shadow-lg hover:shadow-teal/10 transition-all group"
                >
                  <div className="flex items-center gap-1 text-xs text-navy-light mb-2">
                    <Clock className="h-3 w-3" />
                    {interview.time} · {interview.duration}
                  </div>
                  <p className="font-medium text-white text-sm group-hover:text-teal transition-colors truncate">
                    {interview.candidateName}
                  </p>
                  <p className="text-xs text-navy-light truncate">{interview.candidateRole}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {interview.type === "video" ? (
                      <Video className="h-3 w-3 text-teal" />
                    ) : (
                      <MapPin className="h-3 w-3 text-teal" />
                    )}
                    <span className="text-xs text-navy-light">
                      {interview.type === "video" ? "Video" : "In-person"}
                    </span>
                  </div>
                </div>
              ))}
              {(!mockInterviews[day] || mockInterviews[day].length === 0) && (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground p-4">
                  No interviews
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Interviews List */}
      <div className="bg-card border border-border rounded-xl">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Today's Interviews</h3>
        </div>
        <div className="divide-y divide-border">
          {mockInterviews["Mon"].map((interview) => (
            <div key={interview.id} className="p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-teal-light flex items-center justify-center text-white font-bold text-sm">
                  {interview.candidateName.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-medium text-foreground">{interview.candidateName}</p>
                  <p className="text-sm text-muted-foreground">{interview.candidateRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{interview.time}</p>
                  <p className="text-xs text-muted-foreground">{interview.duration}</p>
                </div>
                <Badge className={interview.type === "video" ? "bg-teal/20 text-teal" : "bg-accent/20 text-accent"}>
                  {interview.type === "video" ? "Video Call" : "In Person"}
                </Badge>
                <Button variant="hero" size="sm">
                  Join
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Interviews;
