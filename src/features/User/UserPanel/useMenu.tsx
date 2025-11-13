import { enableAuth } from "@/const/auth";
import { useUserStore } from "@/store/user";
import { authSelectors } from "@/store/user/slices/auth/selectors";
import { CircleUserRound, LogOut } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export type MenuItem = {
  icon: ReactNode;
  key: string;
  label: ReactNode;
};

export type MenuItems = MenuItem[];

export const useMenu = () => {
  const [isLogin, isLoginWithAuth] = useUserStore((s) => [
    authSelectors.isLogin(s),
    authSelectors.isLoginWithAuth(s),
  ]);

  const profile: MenuItems = [
    {
      icon: <CircleUserRound />,
      key: "profile",
      label: <Link href={"/profile"}>Profile</Link>,
    },
  ];

  const logoutItems: MenuItems = isLoginWithAuth
    ? [
        {
          icon: <LogOut />,
          key: "logout",
          label: <span>Logout</span>,
        },
      ]
    : [];

  const mainItems = [
    ...(!enableAuth || (enableAuth && isLoginWithAuth) ? profile : []),
  ];

  return { logoutItems, mainItems };
};
