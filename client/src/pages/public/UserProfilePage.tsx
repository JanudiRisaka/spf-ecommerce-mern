// ----------------- START OF FINAL UserProfilePage.tsx -----------------

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { getMyProfile, updateMyProfile } from '@/api/userApi';
import { getMyOrders } from '@/api/orderApi'; // Correctly importing the new function
import { UpdateUserData, IOrder } from '@/types'; // Removed unused 'User' import

import { toast } from 'sonner';
import { Alert } from '@/components/ui/alert';
import { LoadingPage } from '@/components/shared/LoadingPage';
// --- FIX: Use named imports for all components ---
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { AccountSettings } from '@/components/profile/AccountSettings';
import { OrderHistory } from '@/components/profile/OrderHistory';
import { AccountManagement } from '@/components/profile/AccountManagement'; // Changed from AccountActions to match component
import { deleteMyAccount  } from '@/api/userApi';

export default function UserProfilePage() {
  const { user, token, setUser, isLoggedIn, _hasHydrated } = useAuthStore();
  const [orders, setOrders] = useState<IOrder[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!_hasHydrated) return;
    if (!isLoggedIn || !token) {
      toast.error('Please sign in to view your profile.', { id: 'profile-sign-in' });
      navigate('/auth/login');
      return;
    }

    let active = true;
    setIsLoading(true);
    setLoadError('');
    setOrders(null);
    Promise.allSettled([getMyProfile(token), getMyOrders(token)]).then(([profile, orderHistory]) => {
      if (!active) return;
      if (profile.status === 'fulfilled') setUser(profile.value);
      if (orderHistory.status === 'fulfilled') setOrders(orderHistory.value);
      if (profile.status === 'rejected' || orderHistory.status === 'rejected') {
        setLoadError('Some account details could not be loaded. Refresh the page to try again.');
      }
      setIsLoading(false);
    });

    return () => { active = false; };
  }, [_hasHydrated, isLoggedIn, token, setUser, navigate]);

  const handleUpdateUser = async (data: UpdateUserData): Promise<void> => {
    if (!token) throw new Error('Your session expired. Sign in again to save your profile.');
    const updatedUser = await updateMyProfile(data, token);
    setUser(updatedUser);
  };

  const handleDeleteAccount = async (): Promise<void> => {
    if (!token) throw new Error('Sign in again to delete your account.');
    await deleteMyAccount(token);
    useAuthStore.getState().logout();
    navigate('/');
  };

  const handleExportData = async (): Promise<void> => { console.log("Exporting data..."); };

  if (isLoading) {
    return <LoadingPage />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p role="alert" className="text-lg text-red-700">{loadError || 'Could not load your profile. Please sign in again.'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">My Account</h1>
          <p className="text-gray-600">Manage your profile, orders, and settings.</p>
        </div>
        <div className="space-y-10">
          {loadError && <Alert variant="destructive">{loadError}</Alert>}
          <ProfileHeader user={user} />
          <AccountSettings
            user={user}
            onUpdateUser={handleUpdateUser}
          />
          {orders && <OrderHistory orders={orders} />}
          <AccountManagement
            onDeleteAccount={handleDeleteAccount}
            onExportData={handleExportData}
          />
        </div>
      </div>
    </div>
  );
}
// ----------------- END OF FINAL UserProfilePage.tsx -----------------
