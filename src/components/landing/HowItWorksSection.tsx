import { Upload, Search, GraduationCap, Briefcase } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Create Your Profile",
    description: "Sign up and upload your CV. Our AI will automatically extract your skills, experience, and qualifications.",
  },
  {
    icon: Search,
    step: "02",
    title: "Get Matched",
    description: "Receive personalized job recommendations based on your profile. See your matching score for each opportunity.",
  },
  {
    icon: GraduationCap,
    step: "03",
    title: "Learn & Grow",
    description: "Access tailored learning paths to fill skill gaps. Complete courses and assignments to boost your profile.",
  },
  {
    icon: Briefcase,
    step: "04",
    title: "Land Your Dream Job",
    description: "Apply with confidence, complete assessments, and schedule interviews - all within the platform.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Your Path to 
            <span className="text-accent"> Success</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A streamlined process designed to connect talent with opportunities efficiently.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-accent/50 to-transparent" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Step Number & Icon */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-hero-gradient flex items-center justify-center shadow-lg">
                    <step.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
