'use client';

import { PropsWithChildren, memo } from 'react';

const NoAuthProvider = memo<PropsWithChildren>(({ children }) => {
  return children;
});

NoAuthProvider.displayName = 'NoAuthProvider';

export default NoAuthProvider;