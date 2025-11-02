import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp, AlertTriangle } from "lucide-react";

interface AttendanceRecord {
  id: number;
  course: string;
  courseCode: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  lectureTitle: string;
  duration: number;
  notes?: string;
}

export function AttendanceTracker() {
  const attendanceRecords: AttendanceRecord[] = [
    {
      id: 1,
      course: "Data Structures",
      courseCode: "CS 201",
      date: "2024-03-20",
      status: "present",
      lectureTitle: "Introduction to Arrays",
      duration: 90
    },
    {
      id: 2,
      course: "React Development",
      courseCode: "WEB 301",
      date: "2024-03-20",
      status: "present",
      lectureTitle: "React Hooks Deep Dive",
      duration: 120
    },
    {
      id: 3,
      course: "Database Design",
      courseCode: "DB 250",
      date: "2024-03-19",
      status: "late",
      lectureTitle: "Database Normalization",
      duration: 75,
      notes: "Arrived 15 minutes late due to traffic"
    },
    {
      id: 4,
      course: "Data Structures",
      courseCode: "CS 201",
      date: "2024-03-18",
      status: "present",
      lectureTitle: "Algorithm Analysis",
      duration: 90
    },
    {
      id: 5,
      course: "System Design",
      courseCode: "CS 401",
      date: "2024-03-17",
      status: "absent",
      lectureTitle: "System Architecture",
      duration: 105,
      notes: "Sick leave"
    },
    {
      id: 6,
      course: "React Development",
      courseCode: "WEB 301",
      date: "2024-03-16",
      status: "present",
      lectureTitle: "State Management",
      duration: 120
    },
    {
      id: 7,
      course: "Database Design",
      courseCode: "DB 250",
      date: "2024-03-15",
      status: "excused",
      lectureTitle: "Query Optimization",
      duration: 75,
      notes: "Medical appointment"
    },
    {
      id: 8,
      course: "Data Structures",
      courseCode: "CS 201",
      date: "2024-03-14",
      status: "present",
      lectureTitle: "Linked Lists",
      duration: 90
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'text-green-600 bg-green-100';
      case 'absent': return 'text-red-600 bg-red-100';
      case 'late': return 'text-yellow-600 bg-yellow-100';
      case 'excused': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'absent': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'late': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'excused': return <AlertTriangle className="h-4 w-4 text-blue-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  // Calculate statistics
  const totalRecords = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(r => r.status === 'present').length;
  const lateCount = attendanceRecords.filter(r => r.status === 'late').length;
  const absentCount = attendanceRecords.filter(r => r.status === 'absent').length;
  const excusedCount = attendanceRecords.filter(r => r.status === 'excused').length;
  
  const attendanceRate = Math.round(((presentCount + lateCount) / totalRecords) * 100);
  const presentRate = Math.round((presentCount / totalRecords) * 100);

  // Course-wise attendance
  const courseAttendance = attendanceRecords.reduce((acc, record) => {
    const existing = acc.find(item => item.course === record.courseCode);
    if (existing) {
      existing.total++;
      if (record.status === 'present' || record.status === 'late') {
        existing.attended++;
      }
    } else {
      acc.push({
        course: record.courseCode,
        total: 1,
        attended: record.status === 'present' || record.status === 'late' ? 1 : 0
      });
    }
    return acc;
  }, [] as { course: string; total: number; attended: number }[]);

  // Add attendance rate to course data
  const courseData = courseAttendance.map(course => ({
    ...course,
    rate: Math.round((course.attended / course.total) * 100)
  }));

  // Weekly attendance trend
  const weeklyData = [
    { week: 'Week 1', attendance: 95 },
    { week: 'Week 2', attendance: 88 },
    { week: 'Week 3', attendance: 92 },
    { week: 'Week 4', attendance: 85 },
    { week: 'Week 5', attendance: 90 },
    { week: 'Week 6', attendance: 87 },
    { week: 'Week 7', attendance: 93 }
  ];

  // Status distribution for pie chart
  const statusData = [
    { name: 'Present', value: presentCount, color: '#22c55e' },
    { name: 'Late', value: lateCount, color: '#eab308' },
    { name: 'Absent', value: absentCount, color: '#ef4444' },
    { name: 'Excused', value: excusedCount, color: '#3b82f6' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Attendance Tracker</h1>
        <p className="text-muted-foreground">Monitor your class attendance and identify patterns.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Overall Rate</p>
                <p className="text-2xl font-bold">{attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-2xl font-bold">{presentCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Late</p>
                <p className="text-2xl font-bold">{lateCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold">{absentCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">By Course</TabsTrigger>
          <TabsTrigger value="records">All Records</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Trend</CardTitle>
                <CardDescription>Weekly attendance percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendance" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance Distribution</CardTitle>
                <CardDescription>Breakdown by status</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Attendance</CardTitle>
              <CardDescription>Your latest class attendance records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceRecords.slice(0, 5).map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(record.status)}
                      </div>
                      <div>
                        <p className="font-medium">{record.lectureTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {record.course} • {new Date(record.date).toLocaleDateString()}
                        </p>
                        {record.notes && (
                          <p className="text-xs text-muted-foreground mt-1">{record.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(record.status)}>
                        {record.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{record.duration}min</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Attendance Rates</CardTitle>
                <CardDescription>Attendance percentage by course</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={courseData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="rate" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Statistics</CardTitle>
                <CardDescription>Detailed breakdown by course</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courseData.map((course) => (
                    <div key={course.course} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{course.course}</span>
                        <span className="text-sm text-muted-foreground">
                          {course.attended}/{course.total} ({course.rate}%)
                        </span>
                      </div>
                      <Progress value={course.rate} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseData.map((course) => (
              <Card key={course.course}>
                <CardHeader>
                  <CardTitle className="text-lg">{course.course}</CardTitle>
                  <CardDescription>
                    {course.attended} of {course.total} classes attended
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Attendance Rate</span>
                        <span>{course.rate}%</span>
                      </div>
                      <Progress value={course.rate} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-center p-2 bg-green-50 rounded">
                        <p className="text-green-600 font-medium">{course.attended}</p>
                        <p className="text-xs text-muted-foreground">Attended</p>
                      </div>
                      <div className="text-center p-2 bg-red-50 rounded">
                        <p className="text-red-600 font-medium">{course.total - course.attended}</p>
                        <p className="text-xs text-muted-foreground">Missed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="records" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Attendance Records</CardTitle>
              <CardDescription>Complete history of your class attendance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceRecords.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(record.status)}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{record.lectureTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {record.course} ({record.courseCode}) • {record.duration} minutes
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(record.date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                        {record.notes && (
                          <p className="text-xs text-muted-foreground mt-1 italic">{record.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(record.status)}>
                        {record.status}
                      </Badge>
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