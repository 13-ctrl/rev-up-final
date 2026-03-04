import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  Bell,
  User,
  Settings,
  MessageCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import semiIcon from "@/assets/semi-icon.png";

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
  onNavigate?: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Briefcase, label: "Job Posts", path: "/dashboard/jobs" },
  { icon: GraduationCap, label: "Learning Path", path: "/dashboard/learning" },
  { icon: Calendar, label: "Schedule", path: "/dashboard/schedule" },
  { icon: Bell, label: "Notifications", path: "/dashboard/notifications" },
  { icon: MessageCircle, label: "AI Assistant", path: "/dashboard/chat" },
  { icon: User, label: "Profile", path: "/dashboard/profile" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

const DashboardSidebar = ({
  collapsed,
  onToggle,
  isMobile = false,
  onNavigate,
}: DashboardSidebarProps) => {
  const location = useLocation();
  const showLabels = isMobile || !collapsed;

  const handleNavClick = () => {
    if (isMobile && onNavigate) {
      onNavigate();
    }
  };

  return (
    <aside
      className={cn(
        "h-screen bg-navy border-r border-navy-light/20 flex flex-col",
        isMobile
          ? "w-full"
          : "fixed left-0 top-0 z-40 transition-all duration-300",
        !isMobile && (collapsed ? "w-20" : "w-64")
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-navy-light/20">
        <Link
          to="/"
          className="flex items-center gap-3 min-w-0"
          onClick={handleNavClick}
        >
          {/* Fixed size logo container */}
          <div className="flex-shrink-0 w-[40px] h-[80px] flex items-center justify-center ">
            <img
              src={semiIcon}
              alt="Revup"
              className="h-full w-auto max-w-full object-contain mr-1"
            />
          </div>

          {/* Text - hidden when collapsed */}
          {showLabels && (
            <span className="font-heading font-bold text-xl text-white whitespace-nowrap">
              Revup
            </span>
          )}
        </Link>

        {/* Toggle Button */}
        {!isMobile && (
          <button
            onClick={onToggle}
            className="w-5 h-12 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-navy-light hover:text-white transition-colors flex-shrink-0"
          >
            {collapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
          </button>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-6 px-3">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group",
                  isActive
                    ? "bg-teal/20 text-teal"
                    : "text-navy-light hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0",
                    isActive
                      ? "text-teal"
                      : "text-navy-light group-hover:text-white"
                  )}
                />
                {showLabels && (
                  <span className="font-medium truncate">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User Section */}
      <div className="p-4 border-t border-navy-light/20">
        <div
          className={cn(
            "flex items-center gap-3 mb-4",
            !showLabels && "justify-center"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-teal-light flex items-center justify-center text-white font-bold flex-shrink-0">
            JD
          </div>
          {showLabels && (
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">John Doe</p>
              <p className="text-navy-light text-sm truncate">Developer</p>
            </div>
          )}
        </div>
        <Link
          to="/login"
          onClick={handleNavClick}
          className={cn(
            "flex items-center gap-3 px-3 py-2 w-full rounded-lg text-navy-light hover:bg-white/5 hover:text-white transition-colors",
            !showLabels && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {showLabels && <span>Sign Out</span>}
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
