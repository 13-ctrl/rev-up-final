import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Calendar,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import revupLogo from "@/assets/revup-logo.png";

interface HRSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
  onNavigate?: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/hr" },
  { icon: Users, label: "Candidates", path: "/hr/candidates" },
  { icon: FileText, label: "Job Postings", path: "/hr/postings" },
  { icon: Calendar, label: "Interviews", path: "/hr/interviews" },
  { icon: BarChart3, label: "Analytics", path: "/hr/analytics" },
  { icon: Bell, label: "Notifications", path: "/hr/notifications" },
  { icon: MessageCircle, label: "AI Assistant", path: "/hr/chat" },
  { icon: Settings, label: "Settings", path: "/hr/settings" },
];

const HRSidebar = ({ collapsed, onToggle, isMobile = false, onNavigate }: HRSidebarProps) => {
  const location = useLocation();

  const handleLinkClick = () => {
    if (isMobile && onNavigate) {
      onNavigate();
    }
  };

  return (
    <aside
      className={cn(
        "h-screen bg-gradient-to-b from-navy to-navy-dark border-r border-navy-light/20 flex flex-col",
        isMobile ? "w-full" : cn(
          "fixed left-0 top-0 z-40 transition-all duration-300",
          collapsed ? "w-20" : "w-64"
        )
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-navy-light/20">
        <Link to="/" className="flex items-center gap-3" onClick={handleLinkClick}>
          <img src={revupLogo} alt="Revup" className="h-10 w-auto" />
          {(!collapsed || isMobile) && (
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-white">Revup</span>
              <span className="text-xs text-teal">HR Portal</span>
            </div>
          )}
        </Link>
        
        {/* Toggle Button - inside header for better UX */}
        {!isMobile && (
          <button
            onClick={onToggle}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-navy-light hover:text-white transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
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
                onClick={handleLinkClick}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group",
                  isActive
                    ? "bg-teal/20 text-teal border-l-4 border-teal"
                    : "text-navy-light hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0",
                    isActive ? "text-teal" : "text-navy-light group-hover:text-white"
                  )}
                />
                {(!collapsed || isMobile) && (
                  <span className="font-medium truncate">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User Section */}
      <div className="p-4 border-t border-navy-light/20">
        <div className={cn(
          "flex items-center gap-3 mb-4",
          collapsed && !isMobile && "justify-center"
        )}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-white font-bold">
            HR
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">Sarah Wilson</p>
              <p className="text-navy-light text-sm truncate">HR Manager</p>
            </div>
          )}
        </div>
        <Link
          to="/login"
          onClick={handleLinkClick}
          className={cn(
            "flex items-center gap-3 px-3 py-2 w-full rounded-lg text-navy-light hover:bg-white/5 hover:text-white transition-colors",
            collapsed && !isMobile && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5" />
          {(!collapsed || isMobile) && <span>Sign Out</span>}
        </Link>
      </div>
    </aside>
  );
};

export default HRSidebar;
