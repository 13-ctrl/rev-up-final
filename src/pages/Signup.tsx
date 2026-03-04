import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, ArrowRight, Check, User, Building2 } from "lucide-react";
import revupLogo from "@/assets/revup-logo.png";

type UserType = "developer" | "hr";

const Signup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = (searchParams.get("type") as UserType) || "developer";

  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<UserType>(initialType);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    company: "",
  });

  // Update userType when URL param changes
  useEffect(() => {
    const type = searchParams.get("type") as UserType;
    if (type === "hr" || type === "developer") {
      setUserType(type);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Signup submitted:", { ...formData, userType });
    // Redirect based on user type
    if (userType === "hr") {
      navigate("/hr");
    } else {
      navigate("/dashboard");
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const passwordRequirements = [
    { label: "At least 8 characters", met: formData.password.length >= 8 },
    {
      label: "Contains uppercase letter",
      met: /[A-Z]/.test(formData.password),
    },
    { label: "Contains number", met: /[0-9]/.test(formData.password) },
  ];

  const isHR = userType === "hr";

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <div className="lg:hidden mb-8 text-center">
            <Link to="/">
              <img
                src={revupLogo}
                alt="Revup"
                className="h-13 w-[170px] mx-auto mb-4"
              />
            </Link>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
              {isHR ? "Create HR Account" : "Create Developer Account"}
            </h2>
            <p className="text-muted-foreground">
              {isHR
                ? "Start hiring top talent today"
                : "Join thousands of developers on Revup"}
            </p>
          </div>

          {/* User Type Selection */}
          <div className="mb-8">
            <Label className="text-foreground font-medium mb-3 block">
              I am a...
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setUserType("developer")}
                className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                  userType === "developer"
                    ? "border-teal bg-teal/10 text-teal"
                    : "border-border bg-secondary/30 text-muted-foreground hover:border-teal/50"
                }`}
              >
                <User className="h-8 w-8" />
                <span className="font-medium">Developer</span>
                <span className="text-xs opacity-70">
                  Looking for opportunities
                </span>
              </button>
              <button
                type="button"
                onClick={() => setUserType("hr")}
                className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                  userType === "hr"
                    ? "border-teal bg-teal/10 text-teal"
                    : "border-border bg-secondary/30 text-muted-foreground hover:border-teal/50"
                }`}
              >
                <Building2 className="h-8 w-8" />
                <span className="font-medium">HR / Recruiter</span>
                <span className="text-xs opacity-70">Hiring talent</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-foreground font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => updateFormData("fullName", e.target.value)}
                className="h-12 bg-secondary/50 border-border focus:border-teal focus:ring-teal/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                className="h-12 bg-secondary/50 border-border focus:border-teal focus:ring-teal/20"
              />
            </div>

            {userType === "hr" && (
              <div className="space-y-2 animate-scale-in">
                <Label
                  htmlFor="company"
                  className="text-foreground font-medium"
                >
                  Company Name
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Acme Inc."
                  value={formData.company}
                  onChange={(e) => updateFormData("company", e.target.value)}
                  className="h-12 bg-secondary/50 border-border focus:border-teal focus:ring-teal/20"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => updateFormData("password", e.target.value)}
                  className="h-12 bg-secondary/50 border-border focus:border-teal focus:ring-teal/20 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {formData.password && (
                <div className="mt-3 space-y-2 animate-scale-in">
                  {passwordRequirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          req.met ? "bg-teal text-white" : "bg-muted"
                        }`}
                      >
                        {req.met && <Check size={12} />}
                      </div>
                      <span
                        className={
                          req.met ? "text-teal" : "text-muted-foreground"
                        }
                      >
                        {req.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              type="submit"
              variant="hero"
              className="w-full h-12 text-base group mt-6"
            >
              Create Account
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            By signing up, you agree to our{" "}
            <Link to="/terms" className="text-teal hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-teal hover:underline">
              Privacy Policy
            </Link>
          </p>

          <p className="mt-6 text-center text-muted-foreground">
            Already have an account?{" "}
            <Link
              to={`/login?type=${userType}`}
              className="text-teal hover:text-teal-light font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-bl from-navy via-navy-dark to-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2314B8A6%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />

        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
          <Link to="/" className="mb-12 mt-0">
            <img
              src={revupLogo}
              alt="Revup"
              className="h-13 w-[170px] mx-auto mt-0"
            />
          </Link>

          <div className="text-center max-w-md mt-0">
            <h1 className="text-4xl font-heading font-bold text-white mb-6 mt-0">
              {isHR ? (
                <>
                  Find Top <span className="text-teal">Talent</span>
                </>
              ) : (
                <>
                  Start Your Journey with{" "}
                  <span className="text-teal">Revup</span>
                </>
              )}
            </h1>
            <p className="text-navy-light text-lg leading-relaxed mb-8">
              {isHR
                ? "Access our pool of talented developers and streamline your hiring process with AI-powered matching."
                : "Whether you're a developer seeking your next challenge or an HR professional looking for top talent, we've got you covered."}
            </p>
          </div>

          <div className="mt-8 space-y-4 w-full max-w-sm">
            {(isHR
              ? [
                  "AI-powered candidate matching",
                  "Streamlined interview scheduling",
                  "Comprehensive analytics dashboard",
                  "Collaborative hiring tools",
                ]
              : [
                  "AI-powered job matching",
                  "Smart interview scheduling",
                  "Real-time notifications",
                  "Comprehensive analytics",
                ]
            ).map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="w-8 h-8 rounded-full bg-teal/20 flex items-center justify-center">
                  <Check className="h-4 w-4 text-teal" />
                </div>
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
