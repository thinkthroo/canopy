import type { UserStore } from '@/store/user';
import { enableAuth, } from '@/const/auth';
import { CanopyUser } from '@/types/user';
import { BRANDING_NAME } from '@/const/branding';

const DEFAULT_USERNAME = BRANDING_NAME

const nickName = (s: UserStore) => {
  const defaultNickName = s.user?.fullName || s.user?.username;
  if (!enableAuth) {
    return defaultNickName;
  }

  if (s.isSignedIn) return defaultNickName;

  return 'anonymous';
};

const username = (s: UserStore) => {
  if (!enableAuth) {
    return DEFAULT_USERNAME;
  }

  if (s.isSignedIn) return s.user?.username;

  return 'anonymous';
};

export const userProfileSelectors = {
  displayUserName: (s: UserStore): string => username(s) || s.user?.email || '',
  email: (s: UserStore): string => s.user?.email || '',
  fullName: (s: UserStore): string => s.user?.fullName || '',
  nickName,
  userAvatar: (s: UserStore): string => s.user?.avatar || '',
  userId: (s: UserStore) => s.user?.id,
  userProfile: (s: UserStore): CanopyUser | null | undefined => s.user,
  username,
};

const isLogin = (s: UserStore) => {
  if (!enableAuth) return true;

  return s.isSignedIn;
};

export const authSelectors = {
  isLoaded: (s: UserStore) => s.isLoaded,
  isLogin,
  isLoginWithAuth: (s: UserStore) => s.isSignedIn,
};