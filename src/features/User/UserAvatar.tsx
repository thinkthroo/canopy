import { forwardRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUserStore } from "@/store/user";
import { userProfileSelectors } from "@/store/user/slices/auth/selectors";

const UserAvatar = forwardRef<HTMLDivElement>(
    (props, ref) => {

        const [avatar, username] = useUserStore((s) => [
            userProfileSelectors.userAvatar(s),
            userProfileSelectors.username(s),
        ]);

        return (
            <Avatar>
                <AvatarImage src={avatar} />
                <AvatarFallback>{username}</AvatarFallback>
            </Avatar>
        );
    }
);

UserAvatar.displayName = 'UserAvatar';

export default UserAvatar;
    