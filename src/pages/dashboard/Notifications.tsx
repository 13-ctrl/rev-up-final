import { useState } from "react";
import { Bell, Briefcase, Calendar, MessageCircle, CheckCircle, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Notification {
  id: number;
  type: "job" | "interview" | "message" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: "job",
    title: "New job match!",
    description: "Senior React Developer at TechCorp Inc matches 95% of your profile",
    time: "5 min ago",
    read: false,
  },
  {
    id: 2,
    type: "interview",
    title: "Interview scheduled",
    description: "Your interview with StartupXYZ has been confirmed for Dec 18 at 2:30 PM",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "message",
    title: "New message from recruiter",
    description: "Hi John, I'd love to discuss an opportunity at InnovateLabs...",
    time: "3 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "system",
    title: "Profile updated",
    description: "Your profile changes have been saved successfully",
    time: "Yesterday",
    read: true,
  },
  {
    id: 5,
    type: "job",
    title: "Application viewed",
    description: "TechCorp Inc has viewed your application for Senior React Developer",
    time: "2 days ago",
    read: true,
  },
];

const getIcon = (type: Notification["type"]) => {
  switch (type) {
    case "job":
      return Briefcase;
    case "interview":
      return Calendar;
    case "message":
      return MessageCircle;
    default:
      return Bell;
  }
};

const getIconColor = (type: Notification["type"]) => {
  switch (type) {
    case "job":
      return "bg-teal/10 text-teal";
    case "interview":
      return "bg-purple-500/10 text-purple-500";
    case "message":
      return "bg-blue-500/10 text-blue-500";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filteredNotifications = filter === "unread"
    ? notifications.filter((n) => !n.read)
    : notifications;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              filter === "all"
                ? "bg-teal text-white"
                : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
            )}
          >
            All
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2",
              filter === "unread"
                ? "bg-teal text-white"
                : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
            )}
          >
            Unread
            {unreadCount > 0 && (
              <span className={cn(
                "w-5 h-5 rounded-full text-xs flex items-center justify-center",
                filter === "unread" ? "bg-white/20" : "bg-teal text-white"
              )}>
                {unreadCount}
              </span>
            )}
          </button>
        </div>
        <Button variant="ghost" size="sm" onClick={markAllAsRead}>
          Mark all as read
        </Button>
      </div>

      {/* Notifications List */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredNotifications.map((notification) => {
              const Icon = getIcon(notification.type);
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "p-4 flex items-start gap-4 transition-colors hover:bg-secondary/30",
                    !notification.read && "bg-teal/5"
                  )}
                >
                  <div className={cn("p-3 rounded-lg", getIconColor(notification.type))}>
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className={cn(
                          "font-medium text-foreground",
                          !notification.read && "font-semibold"
                        )}>
                          {notification.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {notification.description}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleRead(notification.id)}
                        className="flex-shrink-0 text-muted-foreground hover:text-teal transition-colors"
                        title={notification.read ? "Mark as unread" : "Mark as read"}
                      >
                        {notification.read ? (
                          <Circle className="h-5 w-5" />
                        ) : (
                          <CheckCircle className="h-5 w-5 text-teal" />
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {notification.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium text-foreground mb-2">No notifications</h3>
            <p className="text-sm text-muted-foreground">
              {filter === "unread"
                ? "You've read all your notifications!"
                : "You don't have any notifications yet."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
