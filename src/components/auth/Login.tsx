import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { GraduationCap, Mail, Lock, Eye, EyeOff, User, Target } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "./AuthContext";

interface LoginProps {
  onLogin: (user: { email: string; name: string; role: string }) => void;
  onSwitchToRegister: () => void;
}

export function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  // Simple live validation
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length > 0;
  const isFormValid = isEmailValid && isPasswordValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!email) {
      toast.error("Email cannot be empty");
      setIsLoading(false);
      return;
    } else if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error("Email format is invalid");
      setIsLoading(false);
      return;
    }

    if (!password) {
      toast.error("Password cannot be empty");
      setIsLoading(false);
      return;
    }

    if (email && password) {
      const user = {
        email,
        name: email.split('@')[0].replace(/[^a-zA-Z\s]/g, '').trim() || "Student",
        role: "Computer Science"
      };

      toast.success("Welcome to StudyHub!");
      login(user);
    } else {
      toast.error("Please fill in all fields");
    }

    setIsLoading(false);
  };

  const handleDemoLogin = () => {
    const demoUser = {
      email: "demo@studyhub.com",
      name: "John Doe",
      role: "Computer Science"
    };

    toast.success("Logged in with demo account!");
    login(demoUser);
  };

  return (
    <div className="w-full relative z-10">
      {/* Logo Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glow-effect mb-4">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold gradient-text">StudyHub</h1>
        <p className="text-muted-foreground mt-2">Your academic journey starts here</p>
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

      {/* Login Form */}
      <Card className="card-3d">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl gradient-text">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your account to continue your learning journey
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="p-4 py-3 items-center glass-card border-purple-200 focus:border-purple-400"
                // required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-8 py-3 items-center pr-10 glass-card border-purple-200 focus:border-purple-400"
                // required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full btn-3d cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled-bg-purple-300"
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-purple-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div> */}

          {/* <Button 
              variant="outline" 
              onClick={handleDemoLogin}
              className="w-full border-purple-300 hover:bg-purple-50"
            >
              Try Demo Account
            </Button> */}

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-purple-600 hover:text-purple-700 font-medium underline-offset-4 hover:underline cursor-pointer"
              >
                Sign up
              </button>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-muted-foreground">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}