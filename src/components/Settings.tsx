import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { useTheme } from "./ThemeContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Moon, 
  Globe, 
  Database,
  Trash2,
  Download,
  Key,
  Eye
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export function Settings() {
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      achievements: true,
      deadlines: true,
      lectures: false
    },
    privacy: {
      profileVisible: true,
      showProgress: true,
      shareAchievements: false
    },
    preferences: {
      theme: theme,
      language: "en",
      timezone: "UTC-5"
    }
  });

  useEffect(() => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        theme: theme
      }
    }));
  }, [theme]);

  const handleSettingChange = (category: string, key: string, value: boolean | string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
    if (category === "preferences" && key === "theme" && typeof value === "string") {
      setTheme(value as "light" | "dark" | "system");
    }
    toast.success("Setting updated successfully!");
  };

  return (
    <div className="space-y-8 perspective-container">
      <div className="depth-layer-1">
        <h1 className="gradient-text">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and privacy settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Notifications */}
        <Card className="card-3d interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Choose what notifications you want to receive</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive notifications via email</p>
              </div>
              <Switch
                checked={settings.notifications.email}
                onCheckedChange={(checked: boolean) => handleSettingChange('notifications', 'email', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
              </div>
              <Switch
                checked={settings.notifications.push}
                onCheckedChange={(checked: boolean) => handleSettingChange('notifications', 'push', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Achievement Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when you earn achievements</p>
              </div>
              <Switch
                checked={settings.notifications.achievements}
                onCheckedChange={(checked: boolean) => handleSettingChange('notifications', 'achievements', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Deadline Reminders</Label>
                <p className="text-sm text-muted-foreground">Reminders for upcoming deadlines</p>
              </div>
              <Switch
                checked={settings.notifications.deadlines}
                onCheckedChange={(checked: boolean) => handleSettingChange('notifications', 'deadlines', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Lecture Updates</Label>
                <p className="text-sm text-muted-foreground">Notifications about lecture changes</p>
              </div>
              <Switch
                checked={settings.notifications.lectures}
                onCheckedChange={(checked: boolean) => handleSettingChange('notifications', 'lectures', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card className="card-3d interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Privacy & Security
            </CardTitle>
            <CardDescription>Control your privacy and security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Public Profile</Label>
                <p className="text-sm text-muted-foreground">Make your profile visible to others</p>
              </div>
              <Switch
                checked={settings.privacy.profileVisible}
                onCheckedChange={(checked: boolean) => handleSettingChange('privacy', 'profileVisible', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Progress</Label>
                <p className="text-sm text-muted-foreground">Display your study progress publicly</p>
              </div>
              <Switch
                checked={settings.privacy.showProgress}
                onCheckedChange={(checked: boolean) => handleSettingChange('privacy', 'showProgress', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Share Achievements</Label>
                <p className="text-sm text-muted-foreground">Allow others to see your achievements</p>
              </div>
              <Switch
                checked={settings.privacy.shareAchievements}
                onCheckedChange={(checked: boolean) => handleSettingChange('privacy', 'shareAchievements', checked)}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <Button variant="outline" className="w-full glass-card justify-start">
                <Key className="h-4 w-4 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full glass-card justify-start">
                <Eye className="h-4 w-4 mr-2" />
                Login Activity
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="card-3d interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Preferences
            </CardTitle>
            <CardDescription>Customize your app experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select value={settings.preferences.theme} onValueChange={(value: string) => handleSettingChange('preferences', 'theme', value)}>
                <SelectTrigger className="glass-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Language</Label>
              <Select value={settings.preferences.language} onValueChange={(value: string) => handleSettingChange('preferences', 'language', value)}>
                <SelectTrigger className="glass-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Timezone</Label>
              <Select value={settings.preferences.timezone} onValueChange={(value: string) => handleSettingChange('preferences', 'timezone', value)}>
                <SelectTrigger className="glass-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                  <SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
                  <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                  <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                  <SelectItem value="UTC+0">UTC (GMT)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="card-3d interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data Management
            </CardTitle>
            <CardDescription>Manage your account data and exports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full glass-card justify-start">
              <Download className="h-4 w-4 mr-2" />
              Download My Data
            </Button>
            
            <Button variant="outline" className="w-full glass-card justify-start">
              <Download className="h-4 w-4 mr-2" />
              Export Progress Report
            </Button>
            
            <Separator />
            
            <div className="space-y-2">
              <Label className="text-destructive">Danger Zone</Label>
              <Button variant="destructive" className="w-full justify-start">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* App Information */}
      <Card className="card-3d">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5" />
            App Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-4 rounded-lg text-center">
              <h3 className="font-semibold">Version</h3>
              <p className="text-sm text-muted-foreground">StudyHub v2.1.0</p>
            </div>
            <div className="glass-card p-4 rounded-lg text-center">
              <h3 className="font-semibold">Last Updated</h3>
              <p className="text-sm text-muted-foreground">Dec 15, 2024</p>
            </div>
            <div className="glass-card p-4 rounded-lg text-center">
              <h3 className="font-semibold">Support</h3>
              <p className="text-sm text-muted-foreground">help@studyhub.edu</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}