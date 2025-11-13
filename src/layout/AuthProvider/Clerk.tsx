'use client';

import { ClerkProvider } from '@clerk/nextjs';
import { memo, PropsWithChildren } from 'react';
import UserUpdater from './UserUpdater';

const Clerk = memo(({ children }: PropsWithChildren) => {
    return (
        <ClerkProvider
            signUpUrl={'/signup'}
        >
            {children}
            <UserUpdater />
        </ClerkProvider>
    );
});

Clerk.displayName = 'Clerk';

export default Clerk;