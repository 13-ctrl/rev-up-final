import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Play, 
  CheckCircle2, 
  Clock, 
  Trophy,
  Star,
  Lock,
  ChevronRight,
  Code,
  Database,
  Cloud,
  Smartphone,
  Brain,
  Zap
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  completedLessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  icon: React.ElementType;
  isLocked: boolean;
}

interface Skill {
  name: string;
  level: number;
  maxLevel: number;
}

const courses: Course[] = [
  {
    id: "1",
    title: "React Fundamentals",
    description: "Master the basics of React including components, props, and state management.",
    duration: "4 hours",
    lessons: 12,
    completedLessons: 12,
    level: "Beginner",
    category: "Frontend",
    icon: Code,
    isLocked: false,
  },
  {
    id: "2",
    title: "Advanced TypeScript",
    description: "Deep dive into TypeScript generics, utility types, and advanced patterns.",
    duration: "6 hours",
    lessons: 15,
    completedLessons: 8,
    level: "Intermediate",
    category: "Frontend",
    icon: Code,
    isLocked: false,
  },
  {
    id: "3",
    title: "Database Design & SQL",
    description: "Learn relational database design, SQL queries, and optimization techniques.",
    duration: "5 hours",
    lessons: 10,
    completedLessons: 3,
    level: "Intermediate",
    category: "Backend",
    icon: Database,
    isLocked: false,
  },
  {
    id: "4",
    title: "Cloud Architecture",
    description: "Understand cloud services, deployment strategies, and scalable architectures.",
    duration: "8 hours",
    lessons: 20,
    completedLessons: 0,
    level: "Advanced",
    category: "DevOps",
    icon: Cloud,
    isLocked: false,
  },
  {
    id: "5",
    title: "Mobile Development with React Native",
    description: "Build cross-platform mobile apps using React Native.",
    duration: "10 hours",
    lessons: 25,
    completedLessons: 0,
    level: "Intermediate",
    category: "Mobile",
    icon: Smartphone,
    isLocked: true,
  },
  {
    id: "6",
    title: "AI & Machine Learning Basics",
    description: "Introduction to AI concepts and integrating ML models into applications.",
    duration: "7 hours",
    lessons: 18,
    completedLessons: 0,
    level: "Advanced",
    category: "AI/ML",
    icon: Brain,
    isLocked: true,
  },
];

const skills: Skill[] = [
  { name: "React", level: 85, maxLevel: 100 },
  { name: "TypeScript", level: 70, maxLevel: 100 },
  { name: "Node.js", level: 60, maxLevel: 100 },
  { name: "SQL", level: 45, maxLevel: 100 },
  { name: "Cloud", level: 30, maxLevel: 100 },
];

const achievements = [
  { id: "1", title: "First Steps", description: "Complete your first lesson", earned: true, icon: Star },
  { id: "2", title: "Quick Learner", description: "Complete 5 lessons in a day", earned: true, icon: Zap },
  { id: "3", title: "Course Master", description: "Complete your first course", earned: true, icon: Trophy },
  { id: "4", title: "Skill Builder", description: "Reach level 50 in any skill", earned: true, icon: CheckCircle2 },
  { id: "5", title: "Dedicated", description: "Study for 7 days in a row", earned: false, icon: Clock },
  { id: "6", title: "Expert", description: "Complete 5 courses", earned: false, icon: BookOpen },
];

const Learning = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const totalLessons = courses.reduce((acc, course) => acc + course.lessons, 0);
  const completedLessons = courses.reduce((acc, course) => acc + course.completedLessons, 0);
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-500/20 text-green-600 dark:text-green-400";
      case "Intermediate":
        return "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400";
      case "Advanced":
        return "bg-red-500/20 text-red-600 dark:text-red-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getProgressColor = (completed: number, total: number) => {
    const percentage = (completed / total) * 100;
    if (percentage === 100) return "bg-green-500";
    if (percentage > 50) return "bg-yellow-500";
    return "bg-teal";
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-teal/20">
                <BookOpen className="h-6 w-6 text-teal" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Courses</p>
                <p className="text-2xl font-bold">
                  {courses.filter(c => c.completedLessons === c.lessons).length}/{courses.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Lessons Done</p>
                <p className="text-2xl font-bold">{completedLessons}/{totalLessons}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-yellow-500/20">
                <Trophy className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Achievements</p>
                <p className="text-2xl font-bold">
                  {achievements.filter(a => a.earned).length}/{achievements.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-green-500/20">
                <Zap className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold">{overallProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {courses.map((course) => {
              const progress = (course.completedLessons / course.lessons) * 100;
              const isCompleted = course.completedLessons === course.lessons;
              
              return (
                <Card 
                  key={course.id} 
                  className={`relative overflow-hidden transition-all hover:shadow-lg ${
                    course.isLocked ? "opacity-60" : ""
                  }`}
                >
                  {course.isLocked && (
                    <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-10 flex items-center justify-center">
                      <div className="text-center">
                        <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Complete previous courses to unlock</p>
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-teal/20">
                          <course.icon className="h-5 w-5 text-teal" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{course.title}</CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className={getLevelColor(course.level)}>
                              {course.level}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{course.category}</span>
                          </div>
                        </div>
                      </div>
                      {isCompleted && (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <CardDescription>{course.description}</CardDescription>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.lessons} lessons</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{course.completedLessons}/{course.lessons}</span>
                      </div>
                      <Progress 
                        value={progress} 
                        className="h-2"
                      />
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={isCompleted ? "outline" : "default"}
                      disabled={course.isLocked}
                    >
                      {isCompleted ? (
                        <>Review Course</>
                      ) : course.completedLessons > 0 ? (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Continue Learning
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Course
                        </>
                      )}
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Skills</CardTitle>
              <CardDescription>
                Track your skill development across different technologies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">
                      Level {skill.level}/{skill.maxLevel}
                    </span>
                  </div>
                  <div className="relative">
                    <Progress value={skill.level} className="h-3" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-medium text-white mix-blend-difference">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended Next Steps</CardTitle>
              <CardDescription>
                Based on your current skill levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="p-2 rounded-lg bg-teal/20">
                    <Database className="h-4 w-4 text-teal" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Complete SQL Fundamentals</p>
                    <p className="text-sm text-muted-foreground">Boost your SQL skill by 20%</p>
                  </div>
                  <Button size="sm">Start</Button>
                </li>
                <li className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="p-2 rounded-lg bg-teal/20">
                    <Cloud className="h-4 w-4 text-teal" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Begin Cloud Architecture</p>
                    <p className="text-sm text-muted-foreground">Unlock cloud deployment skills</p>
                  </div>
                  <Button size="sm">Start</Button>
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <Card 
                key={achievement.id}
                className={`transition-all ${
                  achievement.earned 
                    ? "border-yellow-500/50 bg-yellow-500/5" 
                    : "opacity-60"
                }`}
              >
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className={`inline-flex p-4 rounded-full ${
                      achievement.earned 
                        ? "bg-yellow-500/20" 
                        : "bg-muted"
                    }`}>
                      <achievement.icon className={`h-8 w-8 ${
                        achievement.earned 
                          ? "text-yellow-600 dark:text-yellow-400" 
                          : "text-muted-foreground"
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                    {achievement.earned ? (
                      <Badge className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/30">
                        Earned
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground">
                        Locked
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Learning;
