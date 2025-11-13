// Reference: https://github.com/lobehub/lobe-chat/blob/main/src/layout/AuthProvider/index.tsx#L10
import { PropsWithChildren } from 'react';

import { authEnv } from '@/envs/auth';

import Clerk from './Clerk';
import NoAuth from './NoAuth';

const AuthProvider = ({ children }: PropsWithChildren) => {
  if (authEnv.NEXT_PUBLIC_ENABLE_CLERK_AUTH) return <Clerk>{children}</Clerk>;

  return <NoAuth>{children}</NoAuth>;
};

export default AuthProvider;