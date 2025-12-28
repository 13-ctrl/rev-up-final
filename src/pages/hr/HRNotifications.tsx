import { Bell, UserPlus, Calendar, FileText, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Notification {
  id: string;
  type: "application" | "interview" | "offer" | "system" | "reminder";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "application",
    title: "New Application Received",
    message: "Alex Chen applied for Senior Frontend Developer position",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: "2",
    type: "interview",
    title: "Interview Reminder",
    message: "Interview with Maria Garcia starts in 30 minutes",
    time: "30 minutes ago",
    read: false,
  },
  {
    id: "3",
    type: "offer",
    title: "Offer Accepted",
    message: "David Kim accepted the offer for Backend Developer role",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "4",
    type: "application",
    title: "Multiple Applications",
    message: "5 new applications for DevOps Engineer position",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "system",
    title: "Job Post Expiring",
    message: "UI/UX Designer posting expires in 3 days",
    time: "5 hours ago",
    read: true,
  },
  {
    id: "6",
    type: "reminder",
    title: "Feedback Pending",
    message: "Please submit feedback for James Wilson's interview",
    time: "1 day ago",
    read: true,
  },
];

const typeConfig = {
  application: { icon: UserPlus, color: "text-blue-400", bg: "bg-blue-400/10" },
  interview: { icon: Calendar, color: "text-purple-400", bg: "bg-purple-400/10" },
  offer: { icon: CheckCircle, color: "text-teal", bg: "bg-teal/10" },
  system: { icon: AlertCircle, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  reminder: { icon: Clock, color: "text-accent", bg: "bg-accent/10" },
};

const HRNotifications = () => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Notifications
          </h2>
          <p className="text-muted-foreground">
            {unreadCount} unread notifications
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Mark All Read
          </Button>
          <Button variant="ghost" className="text-muted-foreground">
            Settings
          </Button>
        </div>
      </div>

      {/* Notification Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Applications", "Interviews", "Offers", "System"].map((filter) => (
          <Badge
            key={filter}
            variant={filter === "All" ? "default" : "outline"}
            className={`cursor-pointer ${
              filter === "All" ? "bg-teal text-white" : "hover:bg-secondary"
            }`}
          >
            {filter}
          </Badge>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-card border border-border rounded-xl divide-y divide-border">
        {notifications.map((notification) => {
          const config = typeConfig[notification.type];
          const Icon = config.icon;

          return (
            <div
              key={notification.id}
              className={`p-4 flex items-start gap-4 hover:bg-secondary/30 transition-colors cursor-pointer ${
                !notification.read ? "bg-teal/5" : ""
              }`}
            >
              <div className={`p-2 rounded-lg ${config.bg}`}>
                <Icon className={`h-5 w-5 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}>
                      {notification.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-teal flex-shrink-0 mt-2" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {notification.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HRNotifications;
