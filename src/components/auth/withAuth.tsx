import { redirect } from 'next/navigation';

('server only');

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/utils';

export function withAuth<P>(WrappedComponent: React.ComponentType<P>) {
  return function AuthWrapper(props: P) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const checkSession = async () => {
        try {
          const response = await api.get('/api/verifySession', {
            withCredentials: true,
          });

          console.log(response);

          const verified = response.data;
          if (!verified) {
            redirect(
              '/login?error=Your session has expired. Please log in again.'
            );
          } else {
            setLoading(false);
          }
        } catch (error) {
          //@ts-expect-error
          if (error.status === 403) {
            redirect('/login?error=Please verify your email before loggin In.');
          }
          redirect(
            '/login?error=Your session has expired. Please log in again.'
          );
        }
      };

      checkSession();
    }, []);

    if (loading) {
      return (
        <div
          id="main_landing"
          className="flex h-full min-h-screen w-full flex-col items-center justify-center"
        >
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      );
    }

    //@ts-expect-error
    return <WrappedComponent {...props} />;
  };
}
