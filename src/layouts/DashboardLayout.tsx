import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import AIChatbot from "@/components/dashboard/AIChatbot";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/jobs": "Job Posts",
  "/dashboard/learning": "Learning Path",
  "/dashboard/schedule": "Schedule",
  "/dashboard/notifications": "Notifications",
  "/dashboard/chat": "AI Assistant",
  "/dashboard/profile": "Profile",
  "/dashboard/settings": "Settings",
};

const DashboardLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const pageTitle = pageTitles[location.pathname] || "Dashboard";

  const isChatPage = location.pathname === "/dashboard/chat";

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar Drawer */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-72 bg-navy border-navy-light/20">
          <DashboardSidebar
            collapsed={false}
            onToggle={() => {}}
            isMobile
            onNavigate={() => setMobileMenuOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div
        className={cn(
          "transition-all duration-300",
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
        )}
      >
        <DashboardHeader 
          title={pageTitle} 
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
        />

        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>

      {/* Floating Chatbot (hidden on chat page) */}
      {!isChatPage && showChatbot && (
        <AIChatbot isFloating onClose={() => setShowChatbot(false)} />
      )}

      {/* Chat FAB (hidden on chat page) */}
      {!isChatPage && !showChatbot && (
        <button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-teal to-teal-light rounded-full shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform z-50"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default DashboardLayout;
