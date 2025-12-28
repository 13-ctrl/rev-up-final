import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Code, 
  Users, 
  ArrowRight, 
  FileSearch, 
  TrendingUp, 
  Calendar,
  ClipboardList,
  UserCheck,
  BarChart
} from "lucide-react";

const developerFeatures = [
  { icon: FileSearch, text: "AI-powered job matching" },
  { icon: TrendingUp, text: "Personalized learning paths" },
  { icon: Calendar, text: "Unified schedule management" },
];

const hrFeatures = [
  { icon: ClipboardList, text: "Automated candidate screening" },
  { icon: UserCheck, text: "AI-generated evaluation tickets" },
  { icon: BarChart, text: "Comprehensive analytics & reports" },
];

const UserTypesSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* For Developers */}
          <div id="developers" className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-navy-dark p-8 lg:p-12">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/10 flex items-center justify-center mb-6">
                <Code className="w-8 h-8 text-accent" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
                For Developers
              </h3>
              <p className="text-primary-foreground/80 mb-8 text-lg">
                Find your perfect role with AI-powered matching. Get personalized recommendations, 
                upskill with curated learning paths, and manage your career journey seamlessly.
              </p>
              
              <ul className="space-y-4 mb-8">
                {developerFeatures.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                      <feature.icon className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-primary-foreground/90">{feature.text}</span>
                  </li>
                ))}
              </ul>

              <Button variant="accent" size="lg" asChild>
                <Link to="/login" className="gap-2">
                  Start as Developer
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* For HR */}
          <div id="hr" className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-teal p-8 lg:p-12">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-navy/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-accent-foreground/10 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-accent-foreground" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-accent-foreground mb-4">
                For HR Teams
              </h3>
              <p className="text-accent-foreground/80 mb-8 text-lg">
                Streamline your recruitment process. Automate screening, get AI-powered insights 
                on candidates, and make data-driven hiring decisions with confidence.
              </p>
              
              <ul className="space-y-4 mb-8">
                {hrFeatures.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-foreground/10 flex items-center justify-center">
                      <feature.icon className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <span className="text-accent-foreground/90">{feature.text}</span>
                  </li>
                ))}
              </ul>

              <Button variant="default" size="lg" asChild>
                <Link to="/login" className="gap-2">
                  Start Hiring
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserTypesSection;
