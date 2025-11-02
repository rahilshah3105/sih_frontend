import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useAuth } from "./auth/AuthContext";
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, Camera } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "John Doe",
    email: user?.email || "john.doe@university.edu",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    bio: "Computer Science student passionate about web development and machine learning. Currently pursuing my Bachelor's degree with a focus on full-stack development.",
    dateOfBirth: "1995-06-15",
    studentId: "CS2021001",
    major: "Computer Science",
    year: "Senior",
    gpa: "3.7"
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const stats = [
    { label: "GPA", value: profileData.gpa, icon: "📊" },
    { label: "Year", value: profileData.year, icon: "🎓" },
    { label: "Major", value: profileData.major, icon: "📚" },
    { label: "Student ID", value: profileData.studentId, icon: "🆔" }
  ];

  return (
    <div className="space-y-8 perspective-container">
      <div className="depth-layer-1">
        <h1 className="gradient-text">Profile Settings</h1>
        <p className="text-muted-foreground">Manage your personal information and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Overview */}
        <div className="lg:col-span-1">
          <Card className="card-3d interactive-card">
            <CardHeader className="text-center">
              <div className="relative mx-auto">
                <Avatar className="w-32 h-32 mx-auto mb-4 glass-card">
                  <AvatarImage src="" alt={profileData.name} />
                  <AvatarFallback className="text-2xl glow-effect text-white">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute bottom-2 right-2 rounded-full btn-3d p-2"
                  onClick={() => toast.info("Photo upload feature coming soon!")}
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="gradient-text text-xl">{profileData.name}</CardTitle>
              <CardDescription>{profileData.major} • {profileData.year}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="glass-card p-3 rounded-lg text-center">
                    <div className="text-lg">{stat.icon}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                    <div className="font-semibold">{stat.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2">
          <Card className="card-3d">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>Update your personal details and contact information</CardDescription>
              </div>
              <Button
                onClick={isEditing ? handleSave : () => setIsEditing(true)}
                className={isEditing ? "btn-3d" : "glass-card"}
                variant={isEditing ? "default" : "outline"}
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    disabled={!isEditing}
                    className={isEditing ? "glass-card" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    disabled={!isEditing}
                    className={isEditing ? "glass-card" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!isEditing}
                    className={isEditing ? "glass-card" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profileData.location}
                    onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    disabled={!isEditing}
                    className={isEditing ? "glass-card" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={profileData.dateOfBirth}
                    onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                    disabled={!isEditing}
                    className={isEditing ? "glass-card" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">Student ID</Label>
                  <Input
                    id="studentId"
                    value={profileData.studentId}
                    disabled
                    className="opacity-50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  disabled={!isEditing}
                  className={isEditing ? "glass-card" : ""}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="card-3d">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: "Updated profile information", time: "2 hours ago", type: "profile" },
              { action: "Completed Data Structures assignment", time: "1 day ago", type: "study" },
              { action: "Earned 'Quick Learner' achievement", time: "3 days ago", type: "achievement" },
              { action: "Attended Algorithm Design lecture", time: "5 days ago", type: "lecture" }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 glass-card rounded-lg">
                <div className="w-2 h-2 rounded-full glow-effect"></div>
                <div className="flex-1">
                  <p className="text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge variant="secondary" className="glass-card">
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