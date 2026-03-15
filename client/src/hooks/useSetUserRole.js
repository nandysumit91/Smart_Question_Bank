// src/hooks/useSetUserRole.js
import { useEffect } from 'react';
import { useUser, useClerk } from '@clerk/clerk-react';
import { useLocation } from 'react-router-dom';

export const useSetUserRole = () => {
  const { user } = useUser();
  const { user: clerkUser } = useClerk();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roleParam = params.get('as'); // 'teacher' or 'moderator'

    if (user && roleParam && !user.publicMetadata.role) {
      user.update({
        publicMetadata: {
          role: roleParam,
        },
      });
    }
  }, [user]);
};
