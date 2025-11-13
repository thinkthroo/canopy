import {
  SignInProps,
  SignOut,
  SignedInSessionResource,
  UserProfileProps,
  UserResource,
} from '@clerk/types';

import { CanopyUser } from '@/types/user';

export interface UserAuthState {
  clerkOpenUserProfile?: (props?: UserProfileProps) => void;

  clerkSession?: SignedInSessionResource;
  clerkSignIn?: (props?: SignInProps) => void;
  clerkSignOut?: SignOut;
  clerkUser?: UserResource;
  isLoaded?: boolean;

  isSignedIn?: boolean;
  oAuthSSOProviders?: string[];
  user?: CanopyUser;
}

export const initialAuthState: UserAuthState = {};