import { User, Bell, Shield, Palette, Globe, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";

const settingsSections = [
  {
    icon: Building2,
    title: "Company Settings",
    description: "Manage company information and branding",
  },
  {
    icon: User,
    title: "Profile",
    description: "Update your personal information",
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Configure email and push notifications",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Password, 2FA, and access management",
  },
  {
    icon: Palette,
    title: "Appearance",
    description: "Theme and display preferences",
  },
  {
    icon: Globe,
    title: "Integrations",
    description: "Connect with third-party services",
  },
];

const HRSettings = () => {
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Settings
        </h2>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section) => (
          <div
            key={section.title}
            className="bg-card border border-border rounded-xl p-5 hover:border-teal/50 transition-colors cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-secondary/50 group-hover:bg-teal/10 transition-colors">
                <section.icon className="h-5 w-5 text-muted-foreground group-hover:text-teal transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-teal transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Settings */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        <h3 className="font-semibold text-foreground">Quick Settings</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive emails for new applications</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground">Interview Reminders</Label>
              <p className="text-sm text-muted-foreground">Get reminded 30 minutes before interviews</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground">Weekly Reports</Label>
              <p className="text-sm text-muted-foreground">Receive weekly hiring analytics</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Use dark theme across the platform</p>
            </div>
            <Switch checked={isDarkMode} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="font-semibold text-foreground mb-6">Profile Information</h3>

        <div className="flex items-center gap-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-white font-bold text-2xl">
            SW
          </div>
          <div>
            <Button variant="outline" size="sm">
              Change Photo
            </Button>
            <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name</Label>
            <Input id="firstName" defaultValue="Sarah" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name</Label>
            <Input id="lastName" defaultValue="Wilson" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="sarah.wilson@company.com" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input id="role" defaultValue="HR Manager" className="bg-secondary/50" disabled />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button variant="hero">Save Changes</Button>
        </div>
      </div>
    </div>
  );
};

export default HRSettings;
