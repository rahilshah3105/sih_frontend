import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { GraduationCap, Mail, Lock, User, BookOpen, Eye, EyeOff, Target } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "./AuthContext";

interface RegisterProps {
  onRegister: (user: { email: string; name: string; role: string }) => void;
  onSwitchToLogin: () => void;
}

export function Register({ onRegister, onSwitchToLogin }: RegisterProps) {
  const [formData, setFormData] = useState({
    name: "",
    enrollment: "",
    email: "",
    password: "",
    confirmPassword: "",
    major: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  // Live validation booleans
  const isNameValid = formData.name.length > 0 && /^[a-zA-Z\s]+$/.test(formData.name);
  const isEnrollmentValid = formData.enrollment.length > 0 && /^[0-9]+$/.test(formData.enrollment);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPasswordValid = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(formData.password);
  const isConfirmValid = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;
  const isMajorValid = formData.major.length > 0;
  const isFormValid = isNameValid && isEnrollmentValid && isEmailValid && isPasswordValid && isConfirmValid && isMajorValid;

  const majors = [
    "Computer Science",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Engineering",
    "Business Administration",
    "Psychology",
    "Literature",
    "History",
    "Art & Design",
    "Medicine"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (!formData.name) {
      toast.error("Full Name cannot be empty");
      setIsLoading(false);
      return;
    } else if (!formData.name.match(/^[a-zA-Z\s]+$/)) {
      toast.error("Name can only contain letters and spaces");
      setIsLoading(false);
      return;
    }

    if (!formData.enrollment) {
      toast.error("Enrollment number cannot be empty");
      setIsLoading(false);
      return;
    } else if (!formData.enrollment.match(/^[0-9]+$/)) {
      toast.error("Enrollment number can only contain numbers");
      setIsLoading(false);
      return;
    }

    if (!formData.email) {
      toast.error("Email cannot be empty");
      setIsLoading(false);
      return;
    } else if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error("Email format is invalid");
      setIsLoading(false);
      return;
    }

    if (!formData.password) {
      toast.error("Password cannot be empty");
      setIsLoading(false);
      return;
    } else if (!formData.password.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)) {
      toast.error("Password must contain at least one letter and one number");
      setIsLoading(false);
      return;
    } else if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      setIsLoading(false);
      return;
    }

    // Simulate registration
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = {
      email: formData.email,
      name: formData.name,
      role: formData.major
    };

    toast.success("Account created successfully! Welcome to StudyHub!");
    login(user);
    setIsLoading(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full relative z-10">
      {/* Logo Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glow-effect mb-4">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold gradient-text">StudyHub</h1>
        <p className="text-muted-foreground mt-2">Join thousands of students worldwide</p>
      </div>

      {/* Action Buttons */}
      {/* <div className="flex justify-center gap-4 mb-8">
          <Button
            variant="outline"
            size="sm"
            className="glass-card border-purple-300 hover:bg-purple-50 px-6"
            onClick={() => toast.info("Profile feature coming soon!")}
          >
            <User className="h-4 w-4 mr-2" />
            Profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="glass-card border-purple-300 hover:bg-purple-50 px-6"
            onClick={() => toast.info("Settings feature coming soon!")}
          >
            <Target className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div> */}

      {/* Register Form */}
      <Card className="card-3d">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl gradient-text">Create Account</CardTitle>
          <CardDescription>
            Start your learning journey with StudyHub today
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="p-4 py-3 items-center glass-card border-purple-200 focus:border-purple-400"
                // required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="enrollment">Enrollment Number</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="enrollment"
                  type="text"
                  placeholder="Enter your enrollment number"
                  value={formData.enrollment}
                  onChange={(e) => handleInputChange("enrollment", e.target.value)}
                  className="p-4 py-3 items-center glass-card border-purple-200 focus:border-purple-400"
                // required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="p-4 py-3 items-center glass-card border-purple-200 focus:border-purple-400"
                // required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="major">Major</Label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                <Select onValueChange={(value: string) => handleInputChange("major", value)}
                // required
                >
                  <SelectTrigger className="pl-10 py-3 glass-card border-purple-200 focus:border-purple-400">
                    <SelectValue placeholder="Select your major" />
                  </SelectTrigger>
                  <SelectContent>
                    {majors.map((major) => (
                      <SelectItem key={major} value={major}>
                        {major}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="p-4 py-3 items-center pr-10 glass-card border-purple-200 focus:border-purple-400"
                // required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4 cursor-pointer" /> : <Eye className="h-4 w-4 cursor-pointer" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className="p-4 py-3 items-center pr-10 glass-card border-purple-200 focus:border-purple-400"
                // required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4 cursor-pointer" /> : <Eye className="h-4 w-4 cursor-pointer" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full btn-3d cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled-bg-purple-300"
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <button
                onClick={onSwitchToLogin}
                className="text-purple-600 hover:text-purple-700 font-medium underline-offset-4 hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-muted-foreground">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}