import UserAvatar from "@/features/User/UserAvatar";
import UserPanel from "@/features/User/UserPanel";
import { memo, Suspense } from "react";

const Avatar = memo(() => {
    return <Suspense fallback={<UserAvatar />}>
      <UserPanel />
    </Suspense>
});

Avatar.displayName = 'Avatar';

export default Avatar;