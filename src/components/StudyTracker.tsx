import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Clock, Target, BookOpen, TrendingUp, Calendar, Play, Pause, Square } from "lucide-react";

interface StudySession {
  id: number;
  subject: string;
  duration: number; // in minutes
  date: string;
  type: 'reading' | 'practice' | 'review' | 'project';
  notes?: string;
}

interface StudyGoal {
  id: number;
  subject: string;
  targetHours: number;
  currentHours: number;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
}

export function StudyTracker() {
  const [activeTimer, setActiveTimer] = useState<{ isRunning: boolean; subject: string; startTime: number | null }>({
    isRunning: false,
    subject: '',
    startTime: null
  });

  const studySessions: StudySession[] = [
    { id: 1, subject: "Data Structures", duration: 120, date: "2024-03-20", type: "practice" },
    { id: 2, subject: "React Development", duration: 90, date: "2024-03-20", type: "project" },
    { id: 3, subject: "Algorithms", duration: 75, date: "2024-03-19", type: "reading" },
    { id: 4, subject: "Database Design", duration: 60, date: "2024-03-19", type: "review" },
    { id: 5, subject: "Data Structures", duration: 105, date: "2024-03-18", type: "practice" },
    { id: 6, subject: "React Development", duration: 150, date: "2024-03-18", type: "project" },
    { id: 7, subject: "System Design", duration: 90, date: "2024-03-17", type: "reading" }
  ];

  const studyGoals: StudyGoal[] = [
    { id: 1, subject: "Data Structures", targetHours: 40, currentHours: 28, deadline: "2024-04-15", priority: "high" },
    { id: 2, subject: "React Development", targetHours: 30, currentHours: 22, deadline: "2024-04-10", priority: "medium" },
    { id: 3, subject: "Algorithms", targetHours: 35, currentHours: 15, deadline: "2024-04-20", priority: "high" },
    { id: 4, subject: "Database Design", targetHours: 25, currentHours: 18, deadline: "2024-04-05", priority: "low" }
  ];

  // Process data for charts
  const weeklyData = [
    { day: 'Mon', hours: 3.5 },
    { day: 'Tue', hours: 4.2 },
    { day: 'Wed', hours: 2.8 },
    { day: 'Thu', hours: 5.1 },
    { day: 'Fri', hours: 3.7 },
    { day: 'Sat', hours: 6.2 },
    { day: 'Sun', hours: 4.5 }
  ];

  const subjectData = studySessions.reduce((acc, session) => {
    const existing = acc.find(item => item.subject === session.subject);
    if (existing) {
      existing.hours += session.duration / 60;
    } else {
      acc.push({ subject: session.subject, hours: session.duration / 60 });
    }
    return acc;
  }, [] as { subject: string; hours: number }[]);

  const typeData = [
    { name: 'Reading', value: 25, color: '#8884d8' },
    { name: 'Practice', value: 35, color: '#82ca9d' },
    { name: 'Review', value: 20, color: '#ffc658' },
    { name: 'Project', value: 20, color: '#ff7300' }
  ];

  const getTotalStudyTime = () => {
    return studySessions.reduce((total, session) => total + session.duration, 0);
  };

  const getAverageSessionTime = () => {
    const total = getTotalStudyTime();
    return total / studySessions.length;
  };

  const getCurrentStreak = () => {
    // Mock calculation for study streak
    return 7;
  };

  const startTimer = (subject: string) => {
    setActiveTimer({
      isRunning: true,
      subject,
      startTime: Date.now()
    });
  };

  const stopTimer = () => {
    setActiveTimer({
      isRunning: false,
      subject: '',
      startTime: null
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Study Tracker</h1>
        <p className="text-muted-foreground">Monitor your study sessions and track progress towards your goals.</p>
      </div>

      {/* Study Timer */}
      <Card>
        <CardHeader>
          <CardTitle>Study Timer</CardTitle>
          <CardDescription>Start a focused study session</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            {!activeTimer.isRunning ? (
              <>
                <Button onClick={() => startTimer('Data Structures')}>
                  <Play className="h-4 w-4 mr-2" />
                  Start Session
                </Button>
                <span className="text-muted-foreground">Select a subject to begin</span>
              </>
            ) : (
              <>
                <Button variant="destructive" onClick={stopTimer}>
                  <Square className="h-4 w-4 mr-2" />
                  Stop
                </Button>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Studying {activeTimer.subject}</span>
                  <Badge variant="secondary">Timer Active</Badge>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Study Time</p>
                <p className="text-2xl font-bold">{Math.round(getTotalStudyTime() / 60)}h</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Session</p>
                <p className="text-2xl font-bold">{Math.round(getAverageSessionTime())}m</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold">{getCurrentStreak()} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Sessions</p>
                <p className="text-2xl font-bold">{studySessions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="sessions">Recent Sessions</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Study Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Time by Subject</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={subjectData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={typeData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {typeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="hours" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studyGoals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{goal.subject}</CardTitle>
                    <Badge className={getPriorityColor(goal.priority)}>
                      {goal.priority} priority
                    </Badge>
                  </div>
                  <CardDescription>
                    Target: {goal.targetHours} hours by {new Date(goal.deadline).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{goal.currentHours}/{goal.targetHours} hours</span>
                    </div>
                    <Progress value={(goal.currentHours / goal.targetHours) * 100} />
                  </div>
                  
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{Math.round((goal.currentHours / goal.targetHours) * 100)}% complete</span>
                    <span>{goal.targetHours - goal.currentHours} hours remaining</span>
                  </div>
                  
                  <Button size="sm" className="w-full">
                    Start Study Session
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Study Sessions</CardTitle>
              <CardDescription>Your latest study activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studySessions.slice(0, 10).map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <BookOpen className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">{session.subject}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(session.date).toLocaleDateString()} • {session.duration} minutes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{session.type}</Badge>
                      <span className="text-sm font-medium">{Math.round(session.duration / 60 * 10) / 10}h</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}