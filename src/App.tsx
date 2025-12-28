import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Jobs from "./pages/dashboard/Jobs";
import Learning from "./pages/dashboard/Learning";
import Schedule from "./pages/dashboard/Schedule";
import Notifications from "./pages/dashboard/Notifications";
import Chat from "./pages/dashboard/Chat";
import Profile from "./pages/dashboard/Profile";
import Settings from "./pages/dashboard/Settings";
import HRLayout from "./layouts/HRLayout";
import HRHome from "./pages/hr/HRHome";
import Candidates from "./pages/hr/Candidates";
import JobPostings from "./pages/hr/JobPostings";
import Interviews from "./pages/hr/Interviews";
import Analytics from "./pages/hr/Analytics";
import HRNotifications from "./pages/hr/HRNotifications";
import HRChat from "./pages/hr/HRChat";
import HRSettings from "./pages/hr/HRSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="jobs" element={<Jobs />} />
              <Route path="learning" element={<Learning />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="chat" element={<Chat />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="/hr" element={<HRLayout />}>
              <Route index element={<HRHome />} />
              <Route path="candidates" element={<Candidates />} />
              <Route path="postings" element={<JobPostings />} />
              <Route path="interviews" element={<Interviews />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="notifications" element={<HRNotifications />} />
              <Route path="chat" element={<HRChat />} />
              <Route path="settings" element={<HRSettings />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
