import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BookOpen, Trophy, GraduationCap, Calendar, Users, Target } from "lucide-react";

export function Dashboard() {
  const stats = {
    totalBooks: 24,
    booksRead: 18,
    achievements: 12,
    attendanceRate: 85,
    coursesCompleted: 6,
    currentGPA: 3.7
  };

  const recentActivity = [
    { type: "book", title: "Finished reading 'Clean Code'", time: "2 hours ago" },
    { type: "achievement", title: "Earned 'Code Master' badge", time: "1 day ago" },
    { type: "lecture", title: "Attended Data Structures lecture", time: "2 days ago" },
    { type: "study", title: "Completed React study session", time: "3 days ago" }
  ];

  return (
    <div className="space-y-8 perspective-container">
      <div className="depth-layer-1">
        <h1 className="gradient-text floating-element">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your academic progress overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="card-3d interactive-card group tilt-effect hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Books Progress</CardTitle>
            <div className="w-12 h-12 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <BookOpen className="h-6 w-6 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold gradient-text depth-layer-1 transition-all duration-300">{stats.booksRead}/{stats.totalBooks}</div>
            <Progress value={(stats.booksRead / stats.totalBooks) * 100} className="mt-4 h-3 rounded-full" />
            <p className="text-sm text-muted-foreground mt-3 transition-all duration-300">
              {Math.round((stats.booksRead / stats.totalBooks) * 100)}% completed
            </p>
          </CardContent>
        </Card>

        <Card className="card-3d group hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <Trophy className="h-5 w-5 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text transition-all duration-300">{stats.achievements}</div>
            <p className="text-sm text-muted-foreground transition-all duration-300">
              +3 this month
            </p>
          </CardContent>
        </Card>

        <Card className="card-3d group hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <Calendar className="h-5 w-5 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text transition-all duration-300">{stats.attendanceRate}%</div>
            <Progress value={stats.attendanceRate} className="mt-3 h-2.5 rounded-full" />
            <p className="text-sm text-muted-foreground mt-2 transition-all duration-300">
              Excellent attendance!
            </p>
          </CardContent>
        </Card>

        <Card className="card-3d group hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current GPA</CardTitle>
            <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <GraduationCap className="h-5 w-5 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text transition-all duration-300">{stats.currentGPA}</div>
            <p className="text-sm text-muted-foreground transition-all duration-300">
              Out of 4.0
            </p>
          </CardContent>
        </Card>

        <Card className="card-3d group hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <Target className="h-5 w-5 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text transition-all duration-300">{stats.coursesCompleted}</div>
            <p className="text-sm text-muted-foreground transition-all duration-300">
              This semester
            </p>
          </CardContent>
        </Card>

        <Card className="card-3d group hover:shadow-2xl transition-all duration-500" style={{ animation: 'slideInFromBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s both' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Groups</CardTitle>
            <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center group-hover:pulse-3d transition-all duration-500">
              <Users className="h-5 w-5 text-white group-hover:scale-125 transition-transform duration-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text transition-all duration-300">5</div>
            <p className="text-sm text-muted-foreground transition-all duration-300">
              Active groups
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="card-3d hover:shadow-2xl transition-all duration-500">
        <CardHeader>
          <CardTitle className="gradient-text text-xl">Recent Activity</CardTitle>
          <CardDescription>Your latest academic activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 rounded-xl glass-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg cursor-pointer">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl glow-effect flex items-center justify-center transition-transform duration-500 hover:scale-110">
                    {activity.type === 'book' && <BookOpen className="h-5 w-5 text-white" />}
                    {activity.type === 'achievement' && <Trophy className="h-5 w-5 text-white" />}
                    {activity.type === 'lecture' && <Calendar className="h-5 w-5 text-white" />}
                    {activity.type === 'study' && <GraduationCap className="h-5 w-5 text-white" />}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium transition-colors duration-300">{activity.title}</p>
                  <p className="text-xs text-muted-foreground transition-colors duration-300">{activity.time}</p>
                </div>
                <Badge variant="secondary" className="text-xs bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                  {activity.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}