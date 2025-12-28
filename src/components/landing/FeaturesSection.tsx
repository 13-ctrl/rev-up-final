import { 
  FileText, 
  Target, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  MessageSquare,
  Zap,
  Shield
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Smart CV Analysis",
    description: "Upload your CV and let our AI extract and analyze your skills automatically.",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Target,
    title: "Intelligent Matching",
    description: "Get matched with jobs that align with your skills and career goals with precision.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: BookOpen,
    title: "Learning Paths",
    description: "Personalized roadmaps and course recommendations to bridge skill gaps.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Calendar,
    title: "Schedule Management",
    description: "Keep track of interviews, tasks, and deadlines in one unified calendar.",
    color: "bg-navy-light/10 text-navy-light",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "HR teams get detailed insights on candidate quality and hiring metrics.",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "From screening to interview scheduling - let automation do the heavy lifting.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbot Assistant",
    description: "Get instant answers and guidance throughout your recruitment journey.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Shield,
    title: "Fair Evaluation",
    description: "Objective scoring ensures every candidate gets a fair chance based on merit.",
    color: "bg-navy-light/10 text-navy-light",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Everything You Need to 
            <span className="text-primary"> Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're a developer looking for your next opportunity or an HR professional 
            seeking top talent, Revup has the tools to make it happen.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
