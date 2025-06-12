'use client';

import { withAuth } from '@/components/auth/withAuth';
import { User, Lock, Eye } from 'lucide-react';
import { EditProfile } from '@/components/common/EditProfile';
import { EditSecurity } from '@/components/common/EditSecurity';
import { getProfile, updateUser, updateVisibilidad } from '@/lib/profile';
import { useEffect, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

function settings() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const id = localStorage.getItem('idUsuario');
    const fetchUser = async () => {
      try {
        setUser(await getProfile(id));
      } catch (error) {
        console.warn('Error fetching user profile:', error);
      }
    };

    fetchUser();
  });

  const handleVisibilityChange = async () => {
    try {
      console.log(!user?.data?.visibilidad);
      const response = await updateVisibilidad({
        visibilidad: !user?.data?.visibilidad,
      });
      console.log(response);
      if (response) {
        setUser((prevUser: any) => ({
          ...prevUser,
          data: {
            ...prevUser.data,
            visibilidad: !prevUser.data.visibilidad,
          },
        }));

        console.log(user);
      }

      toast.success('Visibility updated successfully');
    } catch (error) {
      console.error('Error updating visibility:', error);
      toast.error('Failed to update visibility');
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="fondo-entrenamientos tablet:w-1/2">
        <h1 className="text:text-lg font-bold xl:text-2xl">Settings Page</h1>

        <div className="justify- flex flex-col items-start">
          <div className="mt-10 flex w-full flex-row items-center justify-between gap-4">
            <User className="xl:size-8" />
            <h2 className="text-sm xl:text-lg">Edit Profile</h2>
            <EditProfile />
          </div>
          <div className="mt-10 flex w-full flex-row items-center justify-between gap-4">
            <Lock className="xl:size-8" />
            <h2 className="text-sm xl:text-lg">Security</h2>
            <EditSecurity />
          </div>
          <div className="mt-10 flex w-full flex-row items-center justify-between gap-4">
            <Eye className="xl:size-8" />
            <h2 className="text-sm xl:text-lg">Visibility</h2>
            <Switch
              checked={user?.data?.visibilidad}
              onClick={handleVisibilityChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default withAuth(settings);
