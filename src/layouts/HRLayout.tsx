import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import HRSidebar from "@/components/hr-dashboard/HRSidebar";
import HRHeader from "@/components/hr-dashboard/HRHeader";
import AIChatbot from "@/components/dashboard/AIChatbot";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const pageTitles: Record<string, string> = {
  "/hr": "HR Dashboard",
  "/hr/candidates": "Candidates",
  "/hr/postings": "Job Postings",
  "/hr/interviews": "Interviews",
  "/hr/analytics": "Analytics",
  "/hr/notifications": "Notifications",
  "/hr/chat": "AI Assistant",
  "/hr/settings": "Settings",
};

const HRLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const location = useLocation();
  const pageTitle = pageTitles[location.pathname] || "HR Dashboard";

  const isChatPage = location.pathname === "/hr/chat";

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <HRSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar Drawer */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-72 border-none">
          <HRSidebar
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
        <HRHeader 
          title={pageTitle} 
          onMenuClick={() => setMobileMenuOpen(true)}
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

export default HRLayout;