'use client';

import { withAuth } from '@/components/auth/withAuth';
import { User, Lock } from 'lucide-react';
import { EditProfile } from '@/components/common/EditProfile';
import { EditSecurity } from '@/components/common/EditSecurity';

function settings() {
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
        </div>
      </div>
    </div>
  );
}

export default withAuth(settings);
