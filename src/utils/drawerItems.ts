import { USER_ROLE } from "@/constant/role";
import { DrawerItem, TUserRole } from "@/types";
import {
  Shield,
  Users,
  UserCog,
  UserPlus,
  Bell,
  User,
  Key,
  FileText,
  HelpCircle,
  Utensils,
  Megaphone,
  Warehouse,
  ClipboardList,
  History,
} from "lucide-react";

export const drawerItems = (role: TUserRole): DrawerItem[] => {
  const roleMenus: DrawerItem[] = [];

  const defaultMenu: DrawerItem[] = [
    {
      title: "Notifications",
      path: `notifications`,
      icon: Bell,
    },
    {
      title: "Profile",
      path: `profile`,
      icon: User,
    },
    {
      title: "Change Password",
      path: `change-password`,
      icon: Key,
    },
    {
      title: "Support / Help",
      path: `support`,
      icon: HelpCircle,
    },
  ];

  // Admin/SuperAdmin Agency Menus
  const agencyAdminMenus: DrawerItem[] = [
    {
      title: "Dashboard",
      path: ``, // Empty path for /dashboard
      icon: Shield,
    },
    {
      title: "Products",
      path: `products`,
      icon: Warehouse,
    },
    {
      title: "Orders",
      path: `orders`,
      icon: ClipboardList,
    },
    {
      title: "Departments",
      path: `departments`,
      icon: Users,
    },
    {
      title: "Categories",
      path: `categories`,
      icon: FileText,
    },
    {
      title: "Customers",
      path: `customer`,
      icon: UserPlus,
    },
  ];

  switch (role) {
    case USER_ROLE.superAdmin:
    case USER_ROLE.admin:
      roleMenus.push(...agencyAdminMenus);
      break;

    case USER_ROLE.manager:
      // Manager might have limited access
      roleMenus.push(
        {
          title: "Products",
          path: `products`,
          icon: Warehouse,
        },
        {
          title: "Orders",
          path: `orders`,
          icon: ClipboardList,
        }
      );
      break;

    case USER_ROLE.customer:
      roleMenus.push(
        {
          title: "My Orders",
          path: `orders`,
          icon: ClipboardList,
        },
      );
      break;

    default:
      break;
  }

  return [...roleMenus, ...defaultMenu];
};
