import { useState } from "react";
import { Camera, Plus, X, Briefcase, GraduationCap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const Profile = () => {
  const [skills, setSkills] = useState(["React", "TypeScript", "Node.js", "Python", "AWS", "Docker"]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-navy via-navy-dark to-navy" />
        <div className="px-6 pb-6">
          <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-12">
            <div className="relative">
              <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-teal to-teal-light flex items-center justify-center text-white text-3xl font-bold border-4 border-card">
                JD
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-teal rounded-full flex items-center justify-center text-white shadow-lg hover:bg-teal-light transition-colors">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-heading font-bold text-foreground">John Doe</h1>
              <p className="text-muted-foreground">Senior Full Stack Developer</p>
            </div>
            <Button variant="hero">Save Changes</Button>
          </div>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-heading font-semibold text-lg text-foreground mb-4">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" defaultValue="John Doe" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" defaultValue="john@example.com" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" defaultValue="+1 (555) 123-4567" className="bg-secondary/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" defaultValue="San Francisco, CA" className="bg-secondary/50" />
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-heading font-semibold text-lg text-foreground mb-4">Professional Summary</h2>
        <Textarea
          className="bg-secondary/50 min-h-[120px]"
          defaultValue="Senior Full Stack Developer with 8+ years of experience building scalable web applications. Passionate about clean code, user experience, and mentoring junior developers. Expertise in React, Node.js, and cloud technologies."
        />
      </div>

      {/* Skills */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-heading font-semibold text-lg text-foreground mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="px-3 py-1.5 text-sm gap-2">
              {skill}
              <button onClick={() => removeSkill(skill)} className="hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add a skill..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addSkill()}
            className="bg-secondary/50 max-w-xs"
          />
          <Button variant="outline" onClick={addSkill}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Experience */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-foreground">Experience</h2>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="space-y-4">
          {[
            {
              title: "Senior Software Engineer",
              company: "TechCorp Inc",
              period: "2021 - Present",
              description: "Led development of microservices architecture serving 1M+ users",
            },
            {
              title: "Software Engineer",
              company: "StartupXYZ",
              period: "2018 - 2021",
              description: "Built core features for B2B SaaS platform using React and Node.js",
            },
          ].map((exp, idx) => (
            <div key={idx} className="flex gap-4 p-4 rounded-lg bg-secondary/30">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-teal" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{exp.title}</h3>
                <p className="text-sm text-teal">{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-foreground">Education</h2>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="flex gap-4 p-4 rounded-lg bg-secondary/30">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-purple-500" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">B.S. Computer Science</h3>
            <p className="text-sm text-purple-500">Stanford University</p>
            <p className="text-xs text-muted-foreground">2014 - 2018</p>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-foreground">Certifications</h2>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: "AWS Solutions Architect", issuer: "Amazon Web Services", year: "2023" },
            { name: "Professional Scrum Master", issuer: "Scrum.org", year: "2022" },
          ].map((cert, idx) => (
            <div key={idx} className="flex gap-4 p-4 rounded-lg bg-secondary/30">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{cert.name}</h3>
                <p className="text-sm text-amber-500">{cert.issuer}</p>
                <p className="text-xs text-muted-foreground">{cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
