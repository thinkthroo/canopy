import { useRouter } from "next/navigation";
import { memo } from "react";
import { useUserStore } from '@/store/user';
import { useMenu } from "./useMenu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import UserAvatar from "@/features/User/UserAvatar";
import { authSelectors } from "@/store/user/slices/auth/selectors";

const PanelContent = memo(() => {
  const router = useRouter();
  const signOut = useUserStore((s) => s.logout);
  const { mainItems, logoutItems } = useMenu();
  const isLogin = useUserStore(authSelectors.isLogin);

  const handleSignOut = () => {
    signOut();
    router.push('/login');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="cursor-pointer">
          <UserAvatar />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {mainItems.map((item) => (
          <DropdownMenuItem key={item.key}>
            {item.icon}
            {item.label}
          </DropdownMenuItem>
        ))}
        {logoutItems.length > 0 && <DropdownMenuSeparator />}
        {logoutItems.map((item) => (
          <DropdownMenuItem
            key={item.key}
            onClick={handleSignOut}
            variant="destructive"
          >
            {item.icon}
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

PanelContent.displayName = 'PanelContent';

export default PanelContent;