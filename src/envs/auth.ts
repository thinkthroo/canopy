import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const getAuthConfig = () => {
    return createEnv({
        client: {
            NEXT_PUBLIC_ENABLE_CLERK_AUTH: z.boolean().optional(),
        },
        runtimeEnv: {
            NEXT_PUBLIC_ENABLE_CLERK_AUTH: !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
        }
    })
}

export const authEnv = getAuthConfig();