import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Video, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const interviews = [
  {
    id: 1,
    title: "Technical Interview",
    company: "TechCorp Inc",
    time: "10:00 AM - 11:30 AM",
    type: "video",
    day: 15,
  },
  {
    id: 2,
    title: "Culture Fit Interview",
    company: "StartupXYZ",
    time: "2:30 PM - 3:30 PM",
    type: "video",
    day: 18,
  },
  {
    id: 3,
    title: "Final Round",
    company: "InnovateLabs",
    time: "11:00 AM - 12:00 PM",
    type: "onsite",
    day: 20,
  },
];

const Schedule = () => {
  const [currentDate] = useState(new Date(2025, 11, 13)); // December 2025
  const [selectedDay, setSelectedDay] = useState(13);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" });

  const dayInterviews = interviews.filter((i) => i.day === selectedDay);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar */}
      <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-heading font-semibold text-foreground">{monthName}</h2>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Week Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty cells for days before first of month */}
          {Array.from({ length: firstDay }).map((_, idx) => (
            <div key={`empty-${idx}`} className="aspect-square" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const hasInterview = interviews.some((i) => i.day === day);
            const isSelected = day === selectedDay;
            const isToday = day === 13;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={cn(
                  "aspect-square rounded-lg flex flex-col items-center justify-center transition-all relative",
                  isSelected && "bg-teal text-white",
                  !isSelected && isToday && "bg-teal/20 text-teal",
                  !isSelected && !isToday && "hover:bg-secondary/50"
                )}
              >
                <span className={cn("text-sm font-medium", !isSelected && !isToday && "text-foreground")}>
                  {day}
                </span>
                {hasInterview && !isSelected && (
                  <span className="absolute bottom-1.5 w-1.5 h-1.5 bg-teal rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Details */}
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-foreground">
              December {selectedDay}, 2025
            </h3>
            <Button variant="hero" size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Add Event
            </Button>
          </div>

          {dayInterviews.length > 0 ? (
            <div className="space-y-3">
              {dayInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="p-4 rounded-lg bg-secondary/30 border border-border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-foreground">{interview.title}</h4>
                      <p className="text-sm text-muted-foreground">{interview.company}</p>
                    </div>
                    <div className={cn(
                      "p-2 rounded-lg",
                      interview.type === "video" ? "bg-teal/10 text-teal" : "bg-amber-500/10 text-amber-500"
                    )}>
                      {interview.type === "video" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {interview.time}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No events scheduled for this day</p>
            </div>
          )}
        </div>

        {/* Availability Settings */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-heading font-semibold text-foreground mb-4">Your Availability</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
              <span className="text-sm text-foreground">Morning (9AM - 12PM)</span>
              <span className="text-sm text-teal font-medium">Available</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
              <span className="text-sm text-foreground">Afternoon (1PM - 5PM)</span>
              <span className="text-sm text-teal font-medium">Available</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
              <span className="text-sm text-foreground">Evening (6PM - 9PM)</span>
              <span className="text-sm text-muted-foreground">Unavailable</span>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-4">
            Edit Availability
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
