import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Save, Eye, EyeOff } from 'lucide-react';
import { User, UpdateUserData, PasswordChangeData } from '@/types';
import { toast } from 'sonner';
import { Alert } from '@/components/ui/alert';
import { FieldError, fieldErrorProps } from '@/components/shared/FieldError';
import { requestErrorMessage } from '@/lib/requestErrorMessage';
import { onChangePassword } from '@/api/userApi';
import { useAuthStore } from '@/store/authStore';

interface AccountSettingsProps {
  user: User;
  onUpdateUser: (data: UpdateUserData) => Promise<void>;
}

export function AccountSettings({ user, onUpdateUser }: AccountSettingsProps) {
  const { token } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [profileData, setProfileData] = useState<UpdateUserData>({
    name: user.name,
    email: user.email,
  });

  const [passwordData, setPasswordData] = useState<PasswordChangeData>({
    currentPassword: '',
    newPassword: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profileError, setProfileError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateProfileData = () => {
    const newErrors: Record<string, string> = {};
    if (!profileData.name.trim()) newErrors.name = 'Name is required';
    if (!profileData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email.trim())) {
      newErrors.email = 'A valid email is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordData = () => {
    const newErrors: Record<string, string> = {};
    if (!passwordData.currentPassword) newErrors.currentPassword = 'Current password is required';
    if (passwordData.newPassword.length < 8) newErrors.newPassword = 'New password must be at least 8 characters';
    if (!confirmPassword) newErrors.confirmPassword = 'Confirm your new password.';
    else if (passwordData.newPassword !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    if (!validateProfileData()) return;
    setIsLoading(true);
    try {
      await onUpdateUser({ name: profileData.name.trim(), email: profileData.email.trim() });
      toast.success('Profile updated successfully!');
    } catch (error) {
      setProfileError(requestErrorMessage(error, 'Your profile could not be updated. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    if (!validatePasswordData()) return;
    setIsLoading(true);
    try {
      if (!token) throw new Error('Your session expired. Sign in again to change your password.');
      await onChangePassword(passwordData, token);
      setPasswordData({ currentPassword: '', newPassword: '' });
      setConfirmPassword('');
      toast.success('Password changed successfully!');
    } catch (error) {
      const message = requestErrorMessage(error, 'Your password could not be changed. Please try again.');
      if (message === 'Current password is incorrect') {
        setErrors({ currentPassword: message });
      } else {
        setPasswordError(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mb-8 shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-2xl text-black">Account Settings</CardTitle>
        <CardDescription>Manage your account information and security settings</CardDescription>
      </CardHeader>
      <CardContent className="m-2">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 text-white">
            <TabsTrigger value="profile" className="py-2 drop-shadow-md">Profile Information</TabsTrigger>
            <TabsTrigger value="password" className="py-2 drop-shadow-md">Change Password</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <form noValidate onSubmit={handleProfileSubmit} className="space-y-4">
              {profileError && <Alert variant="destructive">{profileError}</Alert>}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  {...fieldErrorProps('name', errors.name)}
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                />
                <FieldError fieldId="name" message={errors.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  {...fieldErrorProps('email', errors.email)}
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
                <FieldError fieldId="email" message={errors.email} />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Update Profile
              </Button>
            </form>
          </TabsContent>

          {/* Password Tab */}
          <TabsContent value="password">
            <form noValidate onSubmit={handlePasswordSubmit} className="space-y-4">
              {passwordError && <Alert variant="destructive">{passwordError}</Alert>}
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    {...fieldErrorProps('currentPassword', errors.currentPassword)}
                    type={showPassword ? 'text' : 'password'}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1 h-7 w-7 bg-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <FieldError fieldId="currentPassword" message={errors.currentPassword} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  {...fieldErrorProps('newPassword', errors.newPassword)}
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                />
                <FieldError fieldId="newPassword" message={errors.newPassword} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  {...fieldErrorProps('confirmPassword', errors.confirmPassword)}
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <FieldError fieldId="confirmPassword" message={errors.confirmPassword} />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Change Password
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
