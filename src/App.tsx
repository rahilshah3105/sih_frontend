import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "./components/ui/sidebar";
import { Dashboard } from "./components/Dashboard";
import { BookTracker } from "./components/BookTracker";
import { AchievementTracker } from "./components/AchievementTracker";
import { StudyTracker } from "./components/StudyTracker";
import { LectureManager } from "./components/LectureManager";
import { AttendanceTracker } from "./components/AttendanceTracker";
import { Profile } from "./components/Profile";
import { Settings } from "./components/Settings";
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import {
  AuthProvider,
  useAuth,
} from "./components/auth/AuthContext";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./components/ThemeContext";
import {
  Home,
  BookOpen,
  Trophy,
  Target,
  Calendar,
  Users,
  GraduationCap,
  User,
  LogOut,
  Settings as SettingsIcon,
} from "lucide-react";
import { Button } from "./components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";
import { toast } from "sonner";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  // { id: "books", label: "Book Tracker", icon: BookOpen },
  { id: "achievements", label: "Achievements", icon: Trophy },
  // { id: "study", label: "Study Tracker", icon: Target },
  // { id: "lectures", label: "Lectures", icon: Calendar },
  { id: "reports", label: "Reports", icon: BookOpen },
  { id: "attendance", label: "Attendance", icon: Users },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [authMode, setAuthMode] = useState<
    "login" | "register"
  >("login");
  const { user, logout, isAuthenticated } = useAuth();
  const { toggleSidebar } = useSidebar();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "books":
        return <BookTracker />;
      case "achievements":
        return <AchievementTracker />;
      case "study":
        return <StudyTracker />;
      case "lectures":
        return <LectureManager />;
      case "attendance":
        return <AttendanceTracker />;
      case "profile":
        return <Profile />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Show authentication screens if not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background perspective-container">
        <div className="w-full max-w-md">
          {authMode === "login" ? (
            <Login
              onLogin={() => {}} // This will be handled by the AuthProvider
              onSwitchToRegister={() => setAuthMode("register")}
            />
          ) : (
            <Register
              onRegister={() => {}} // This will be handled by the AuthProvider
              onSwitchToLogin={() => setAuthMode("login")}
            />
          )}
        </div>
        <Toaster />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-background relative overflow-hidden depth-effect">
      {/* Subtle animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full opacity-10 animate-pulse" style={{top: '15%', left: '20%', animationDelay: '0s', animationDuration: '4s'}}></div>
        <div className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-12 animate-pulse" style={{top: '30%', right: '25%', animationDelay: '2s', animationDuration: '5s'}}></div>
        <div className="absolute w-1 h-1 bg-indigo-400 rounded-full opacity-8 animate-pulse" style={{bottom: '40%', left: '30%', animationDelay: '4s', animationDuration: '6s'}}></div>
        <div className="absolute w-0.5 h-0.5 bg-purple-500 rounded-full opacity-15 animate-pulse" style={{top: '70%', right: '20%', animationDelay: '6s', animationDuration: '4.5s'}}></div>
      </div>

      <Sidebar className="sidebar-3d relative z-10">
        <SidebarHeader className="border-b border-sidebar-border p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg glow-effect flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-lg gradient-text">
              StudyHub
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu className="space-y-3 p-3">
            {menuItems.map((item, index) => (
              <SidebarMenuItem 
                key={item.id}
                style={{ 
                  animation: `slideInFromLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s both`
                }}
              >
                <SidebarMenuButton
                  onClick={() => setActiveTab(item.id)}
                  isActive={activeTab === item.id}
                  className={`w-full justify-start transition-all duration-500 rounded-xl tilt-effect ${
                    activeTab === item.id
                      ? "btn-3d text-white shadow-lg transform translateZ(15px)"
                      : "hover:bg-sidebar-accent hover:shadow-lg hover:transform hover:scale-105 hover:translateZ(10px) text-sidebar-foreground glass-card"
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-3 transition-transform duration-300" />
                  {item.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <div className="mt-auto p-4" style={{ animation: `slideInFromBottom 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s both` }}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="glass-card flex items-center space-x-3 p-4 rounded-xl cursor-pointer hover:shadow-2xl transition-all duration-500 tilt-effect hover:transform hover:scale-105">
                  <div className="w-12 h-12 rounded-full glow-effect flex items-center justify-center pulse-3d">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate gradient-text">
                      {user?.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user?.role}
                    </p>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 card-3d"
              >
                <DropdownMenuLabel>
                  My Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => setActiveTab("profile")}
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => setActiveTab("settings")}
                >
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-red-600 focus:text-red-600"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </SidebarContent>
      </Sidebar>

      <div className="flex-1 flex flex-col relative z-10">
        <header className="header-3d p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <SidebarTrigger className="btn-3d p-3 rounded-xl hover:rotate-180 transition-transform duration-500" />
            <div className="flex-1">
              <h1 className="text-3xl font-bold gradient-text depth-layer-1">
                {menuItems.find((item) => item.id === activeTab)
                  ?.label || "Settings"}
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-2 opacity-60"></div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="glass-card px-4 py-2 rounded-xl">
              <span className="text-sm text-muted-foreground">
                Welcome back, <span className="gradient-text font-medium">{user?.name}</span>
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 btn-3d px-4 py-2 rounded-xl transition-all duration-300"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-8 relative">
          <div className="max-w-7xl mx-auto relative z-10" style={{ animation: `slideInFromBottom 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both` }}>
            <div className="depth-effect">
              {renderContent()}
            </div>
          </div>
          
          {/* Subtle decorative elements */}
          <div className="absolute top-20 right-10 w-24 h-24 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-5 blur-2xl animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-28 h-28 bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-4 blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        </main>
      </div>

      <Toaster />
    </div>
  );
}

  export default function App() {
    return (
      <ThemeProvider>
        <AuthProvider>
          <SidebarProvider>
            <AppContent />
          </SidebarProvider>
        </AuthProvider>
      </ThemeProvider>
    );
  }