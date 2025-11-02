import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar as CalendarIcon, Clock, MapPin, User, Plus, FileText, Video, Download } from "lucide-react";

interface Lecture {
  id: number;
  title: string;
  course: string;
  instructor: string;
  date: string;
  time: string;
  duration: number; // in minutes
  location: string;
  type: 'in-person' | 'online' | 'hybrid';
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  description?: string;
  materials?: string[];
  recordingUrl?: string;
  notes?: string;
}

export function LectureManager() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const lectures: Lecture[] = [
    {
      id: 1,
      title: "Introduction to Data Structures",
      course: "CS 201",
      instructor: "Dr. Smith",
      date: "2024-03-21",
      time: "09:00",
      duration: 90,
      location: "Room 101",
      type: "in-person",
      status: "upcoming",
      description: "Overview of basic data structures including arrays, linked lists, and stacks.",
      materials: ["slides.pdf", "handout.docx"]
    },
    {
      id: 2,
      title: "React Hooks Deep Dive",
      course: "WEB 301",
      instructor: "Prof. Johnson",
      date: "2024-03-21",
      time: "14:00",
      duration: 120,
      location: "Online - Zoom",
      type: "online",
      status: "upcoming",
      description: "Advanced concepts in React hooks including custom hooks and performance optimization.",
      materials: ["react-hooks-guide.pdf"]
    },
    {
      id: 3,
      title: "Database Normalization",
      course: "DB 250",
      instructor: "Dr. Brown",
      date: "2024-03-20",
      time: "10:30",
      duration: 75,
      location: "Lab 202",
      type: "hybrid",
      status: "completed",
      description: "Understanding database normalization forms and their practical applications.",
      recordingUrl: "https://example.com/recording/123",
      notes: "Covered 1NF, 2NF, and 3NF with practical examples"
    },
    {
      id: 4,
      title: "Algorithm Analysis",
      course: "CS 201",
      instructor: "Dr. Smith",
      date: "2024-03-19",
      time: "09:00",
      duration: 90,
      location: "Room 101",
      type: "in-person",
      status: "completed",
      description: "Big O notation and complexity analysis of algorithms.",
      materials: ["algorithm-analysis.pdf", "practice-problems.pdf"],
      notes: "Focused on time complexity analysis. Assignment due next week."
    },
    {
      id: 5,
      title: "System Design Principles",
      course: "CS 401",
      instructor: "Dr. Wilson",
      date: "2024-03-22",
      time: "11:00",
      duration: 105,
      location: "Auditorium A",
      type: "in-person",
      status: "upcoming",
      description: "Scalability, reliability, and maintainability in system design."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'text-blue-600 bg-blue-100';
      case 'ongoing': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in-person': return 'text-purple-600 bg-purple-100';
      case 'online': return 'text-blue-600 bg-blue-100';
      case 'hybrid': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const upcomingLectures = lectures.filter(l => l.status === 'upcoming').slice(0, 3);
  const todaysLectures = lectures.filter(l => l.date === new Date().toISOString().split('T')[0]);

  const stats = {
    totalLectures: lectures.length,
    attended: lectures.filter(l => l.status === 'completed').length,
    upcoming: lectures.filter(l => l.status === 'upcoming').length,
    attendanceRate: Math.round((lectures.filter(l => l.status === 'completed').length / lectures.filter(l => l.status !== 'upcoming').length) * 100)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Lecture Manager</h1>
          <p className="text-muted-foreground">Manage your class schedule, materials, and attendance.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Lecture
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Lecture</DialogTitle>
              <DialogDescription>Add a new lecture to your schedule.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Lecture title" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">Course</Label>
                <Input id="course" placeholder="Course code" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor</Label>
                <Input id="instructor" placeholder="Instructor name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input id="time" type="time" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input id="duration" type="number" placeholder="90" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Room or online link" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in-person">In-Person</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Lecture description" />
              </div>
            </div>
            <Button className="w-full" onClick={() => setIsAddDialogOpen(false)}>
              Add Lecture
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Lectures</p>
                <p className="text-2xl font-bold">{stats.totalLectures}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Attended</p>
                <p className="text-2xl font-bold">{stats.attended}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold">{stats.upcoming}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold">{stats.attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card>
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>Select a date to view lectures</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Today's Lectures */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Lectures</CardTitle>
            <CardDescription>Your schedule for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysLectures.length > 0 ? (
                todaysLectures.map((lecture) => (
                  <div key={lecture.id} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{lecture.title}</h4>
                      <Badge className={getStatusColor(lecture.status)}>
                        {lecture.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{lecture.course} • {lecture.instructor}</p>
                    <div className="flex items-center text-xs text-muted-foreground mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {lecture.time} ({lecture.duration}min)
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 mr-1" />
                      {lecture.location}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">No lectures scheduled for today</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Lectures */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Lectures</CardTitle>
            <CardDescription>Next lectures in your schedule</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingLectures.map((lecture) => (
                <div key={lecture.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{lecture.title}</h4>
                    <Badge className={getTypeColor(lecture.type)}>
                      {lecture.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{lecture.course} • {lecture.instructor}</p>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    <CalendarIcon className="h-3 w-3 mr-1" />
                    {new Date(lecture.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {lecture.time} ({lecture.duration}min)
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Lectures */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Lectures</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {lectures.map((lecture) => (
              <Card key={lecture.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{lecture.title}</CardTitle>
                      <CardDescription>{lecture.course} • {lecture.instructor}</CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Badge className={getStatusColor(lecture.status)}>
                        {lecture.status}
                      </Badge>
                      <Badge className={getTypeColor(lecture.type)}>
                        {lecture.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                      {new Date(lecture.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                      {lecture.time} ({lecture.duration}min)
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      {lecture.location}
                    </div>
                  </div>

                  {lecture.description && (
                    <p className="text-sm text-muted-foreground">{lecture.description}</p>
                  )}

                  {lecture.materials && lecture.materials.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {lecture.materials.map((material, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <FileText className="h-3 w-3 mr-1" />
                          {material}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      {lecture.recordingUrl && (
                        <Button size="sm" variant="outline">
                          <Video className="h-4 w-4 mr-2" />
                          Watch Recording
                        </Button>
                      )}
                      {lecture.materials && (
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Materials
                        </Button>
                      )}
                    </div>
                    {lecture.notes && (
                      <Badge variant="secondary">Notes Available</Badge>
                    )}
                  </div>

                  {lecture.notes && (
                    <div className="mt-3 p-3 bg-muted rounded-lg">
                      <p className="text-sm">{lecture.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {lectures
              .filter(lecture => lecture.status === 'completed')
              .map((lecture) => (
                <Card key={lecture.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{lecture.title}</CardTitle>
                        <CardDescription>{lecture.course} • {lecture.instructor}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(lecture.status)}>
                        {lecture.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(lecture.date).toLocaleDateString()} at {lecture.time}
                    </p>
                    {lecture.notes && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm">{lecture.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {lectures
              .filter(lecture => lecture.status === 'upcoming')
              .map((lecture) => (
                <Card key={lecture.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{lecture.title}</CardTitle>
                        <CardDescription>{lecture.course} • {lecture.instructor}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(lecture.status)}>
                        {lecture.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-3">
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                        {new Date(lecture.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        {lecture.time} ({lecture.duration}min)
                      </div>
                    </div>
                    {lecture.description && (
                      <p className="text-sm text-muted-foreground">{lecture.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}