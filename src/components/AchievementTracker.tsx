import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Trophy, Star, Target, Award, Medal, Crown, 
  Users, Briefcase, GraduationCap, BookOpen, 
  Calendar, Heart, MapPin, Building, Plus
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface Achievement {
  id: number;
  title: string;
  description: string;
  category: string;
  type: 'earned' | 'in-progress' | 'locked';
  progress: number;
  maxProgress: number;
  points: number;
  earnedDate?: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface ActivityEntry {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  status: 'verified' | 'pending' | 'draft';
  points: number;
}

export function AchievementTracker() {
  const [activeTab, setActiveTab] = useState("overview");

  const achievements: Achievement[] = [
    {
      id: 1,
      title: "Conference Explorer",
      description: "Attend 5 conferences or workshops",
      category: "Conferences & Workshops",
      type: "in-progress",
      progress: 3,
      maxProgress: 5,
      points: 250,
      icon: "calendar",
      rarity: "rare"
    },
    {
      id: 2,
      title: "Certified Professional",
      description: "Earn 3 industry certifications",
      category: "Certifications",
      type: "in-progress",
      progress: 2,
      maxProgress: 3,
      points: 300,
      icon: "award",
      rarity: "epic"
    },
    {
      id: 3,
      title: "Community Champion",
      description: "Complete 20 hours of volunteer work",
      category: "Club Activities & Volunteering",
      type: "earned",
      progress: 25,
      maxProgress: 20,
      points: 200,
      earnedDate: "2024-02-15",
      icon: "heart",
      rarity: "rare"
    },
    {
      id: 4,
      title: "Competition Master",
      description: "Win first place in academic contest",
      category: "Competitions & Academic Contests",
      type: "earned",
      progress: 1,
      maxProgress: 1,
      points: 500,
      earnedDate: "2024-03-10",
      icon: "trophy",
      rarity: "legendary"
    },
    {
      id: 5,
      title: "Leadership Excellence",
      description: "Hold leadership position for 6 months",
      category: "Leadership Roles & Internships",
      type: "in-progress",
      progress: 4,
      maxProgress: 6,
      points: 400,
      icon: "crown",
      rarity: "epic"
    },
    {
      id: 6,
      title: "Service Hero",
      description: "Complete 50 hours of community service",
      category: "Community Services",
      type: "in-progress",
      progress: 35,
      maxProgress: 50,
      points: 350,
      icon: "building",
      rarity: "epic"
    }
  ];

  const activityEntries: { [key: string]: ActivityEntry[] } = {
    "Conferences & Workshops": [
      {
        id: 1,
        title: "AI & Machine Learning Summit 2024",
        description: "3-day conference on latest AI trends and technologies",
        date: "2024-03-15",
        category: "Conference",
        status: "verified",
        points: 100
      },
      {
        id: 2,
        title: "Web Development Workshop",
        description: "Hands-on React and Node.js workshop",
        date: "2024-02-20",
        category: "Workshop",
        status: "verified",
        points: 75
      },
      {
        id: 3,
        title: "Cybersecurity Bootcamp",
        description: "Intensive 2-day cybersecurity training",
        date: "2024-01-10",
        category: "Workshop",
        status: "verified",
        points: 80
      }
    ],
    "Certifications": [
      {
        id: 4,
        title: "AWS Cloud Practitioner",
        description: "Amazon Web Services foundational certification",
        date: "2024-02-28",
        category: "Cloud Computing",
        status: "verified",
        points: 150
      },
      {
        id: 5,
        title: "Google Analytics Certified",
        description: "Digital marketing analytics certification",
        date: "2024-01-15",
        category: "Digital Marketing",
        status: "verified",
        points: 100
      }
    ],
    "Club Activities & Volunteering": [
      {
        id: 6,
        title: "Computer Science Club President",
        description: "Leading the CS club with 200+ members",
        date: "2024-01-01",
        category: "Leadership",
        status: "verified",
        points: 200
      },
      {
        id: 7,
        title: "Local Food Bank Volunteer",
        description: "25 hours serving community meals",
        date: "2024-02-10",
        category: "Volunteering",
        status: "verified",
        points: 125
      }
    ],
    "Competitions & Academic Contests": [
      {
        id: 8,
        title: "National Programming Contest - 1st Place",
        description: "Won first place in university-level coding competition",
        date: "2024-03-10",
        category: "Programming",
        status: "verified",
        points: 500
      },
      {
        id: 9,
        title: "Math Olympiad - Regional Finalist",
        description: "Qualified for regional finals in mathematics",
        date: "2024-02-05",
        category: "Mathematics",
        status: "verified",
        points: 300
      }
    ],
    "Leadership Roles & Internships": [
      {
        id: 10,
        title: "Software Engineering Intern - TechCorp",
        description: "3-month internship in full-stack development",
        date: "2024-01-15",
        category: "Internship",
        status: "verified",
        points: 400
      },
      {
        id: 11,
        title: "Student Government Representative",
        description: "Elected representative for Computer Science department",
        date: "2024-02-01",
        category: "Leadership",
        status: "verified",
        points: 250
      }
    ],
    "Community Services": [
      {
        id: 12,
        title: "Code for Good Hackathon",
        description: "Developed app for local nonprofit organization",
        date: "2024-03-01",
        category: "Technology",
        status: "verified",
        points: 200
      },
      {
        id: 13,
        title: "Elementary School Tutoring",
        description: "15 hours tutoring math and science",
        date: "2024-02-15",
        category: "Education",
        status: "verified",
        points: 150
      }
    ]
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'calendar': return <Calendar className="h-6 w-6" />;
      case 'award': return <Award className="h-6 w-6" />;
      case 'heart': return <Heart className="h-6 w-6" />;
      case 'trophy': return <Trophy className="h-6 w-6" />;
      case 'crown': return <Crown className="h-6 w-6" />;
      case 'building': return <Building className="h-6 w-6" />;
      default: return <Trophy className="h-6 w-6" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Conferences & Workshops': return <Calendar className="h-5 w-5" />;
      case 'Certifications': return <Award className="h-5 w-5" />;
      case 'Club Activities & Volunteering': return <Heart className="h-5 w-5" />;
      case 'Competitions & Academic Contests': return <Trophy className="h-5 w-5" />;
      case 'Leadership Roles & Internships': return <Crown className="h-5 w-5" />;
      case 'Community Services': return <Building className="h-5 w-5" />;
      default: return <Star className="h-5 w-5" />;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const stats = {
    totalAchievements: achievements.length,
    earned: achievements.filter(a => a.type === 'earned').length,
    inProgress: achievements.filter(a => a.type === 'in-progress').length,
    totalPoints: achievements.filter(a => a.type === 'earned').reduce((sum, a) => sum + a.points, 0)
  };

  const categories = [
    "Conferences & Workshops",
    "Certifications", 
    "Club Activities & Volunteering",
    "Competitions & Academic Contests",
    "Leadership Roles & Internships",
    "Community Services"
  ];

  const renderCategoryPage = (category: string) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {getCategoryIcon(category)}
          <div>
            <h2 className="text-2xl font-bold gradient-text">{category}</h2>
            <p className="text-muted-foreground">Track and manage your {category.toLowerCase()}</p>
          </div>
        </div>
        <Button className="btn-3d" onClick={() => toast.info("Add new entry feature coming soon!")}>
          <Plus className="h-4 w-4 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="card-3d">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Entries</p>
                <p className="text-2xl font-bold">{activityEntries[category]?.length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-3d">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                <Star className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Verified</p>
                <p className="text-2xl font-bold">
                  {activityEntries[category]?.filter(e => e.status === 'verified').length || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-3d">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Points Earned</p>
                <p className="text-2xl font-bold">
                  {activityEntries[category]?.reduce((sum, e) => sum + (e.status === 'verified' ? e.points : 0), 0) || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        {activityEntries[category]?.map((entry) => (
          <Card key={entry.id} className="card-3d interactive-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-lg">{entry.title}</CardTitle>
                    <Badge className={getStatusColor(entry.status)}>
                      {entry.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm">{entry.description}</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    {new Date(entry.date).toLocaleDateString()}
                  </div>
                  <div className="text-lg font-bold gradient-text">
                    {entry.points} pts
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        )) || (
          <Card className="card-3d">
            <CardContent className="p-8 text-center">
              <div className="opacity-50">
                {getCategoryIcon(category)}
              </div>
              <h3 className="mt-4 text-lg font-semibold">No entries yet</h3>
              <p className="text-muted-foreground">Start adding your {category.toLowerCase()} to track your progress!</p>
              <Button className="btn-3d mt-4" onClick={() => toast.info("Add new entry feature coming soon!")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Entry
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 perspective-container">
      <div className="depth-layer-1">
        <h1 className="gradient-text">Achievement Tracker</h1>
        <p className="text-muted-foreground">Track your academic milestones and unlock new achievements.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-7 glass-card">
          <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
          <TabsTrigger value="conferences" className="text-xs">Conferences</TabsTrigger>
          <TabsTrigger value="certifications" className="text-xs">Certifications</TabsTrigger>
          <TabsTrigger value="clubs" className="text-xs">Clubs & Volunteer</TabsTrigger>
          <TabsTrigger value="competitions" className="text-xs">Competitions</TabsTrigger>
          <TabsTrigger value="leadership" className="text-xs">Leadership</TabsTrigger>
          <TabsTrigger value="community" className="text-xs">Community</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="card-3d interactive-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                    <Trophy className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Achievements</p>
                    <p className="text-2xl font-bold">{stats.totalAchievements}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-3d interactive-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Earned</p>
                    <p className="text-2xl font-bold">{stats.earned}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-3d interactive-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">In Progress</p>
                    <p className="text-2xl font-bold">{stats.inProgress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-3d interactive-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg glow-effect flex items-center justify-center">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Points</p>
                    <p className="text-2xl font-bold">{stats.totalPoints}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievement Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={`card-3d interactive-card border-2 ${achievement.type === 'earned' ? 'border-green-200 bg-green-50/50' : achievement.type === 'locked' ? 'border-gray-200 bg-gray-50/50 opacity-60' : 'border-blue-200 bg-blue-50/50'}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${achievement.type === 'earned' ? 'bg-green-100 text-green-600' : achievement.type === 'locked' ? 'bg-gray-100 text-gray-400' : 'bg-blue-100 text-blue-600'}`}>
                      {getIcon(achievement.icon)}
                    </div>
                    <div className="flex space-x-2">
                      <Badge className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {achievement.type === 'in-progress' && (
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{achievement.progress}/{achievement.maxProgress}</span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium gradient-text">
                      {achievement.points} points
                    </span>
                    {achievement.earnedDate && (
                      <span className="text-xs text-muted-foreground">
                        Earned: {new Date(achievement.earnedDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="conferences">
          {renderCategoryPage("Conferences & Workshops")}
        </TabsContent>

        <TabsContent value="certifications">
          {renderCategoryPage("Certifications")}
        </TabsContent>

        <TabsContent value="clubs">
          {renderCategoryPage("Club Activities & Volunteering")}
        </TabsContent>

        <TabsContent value="competitions">
          {renderCategoryPage("Competitions & Academic Contests")}
        </TabsContent>

        <TabsContent value="leadership">
          {renderCategoryPage("Leadership Roles & Internships")}
        </TabsContent>

        <TabsContent value="community">
          {renderCategoryPage("Community Services")}
        </TabsContent>
      </Tabs>
    </div>
  );
}