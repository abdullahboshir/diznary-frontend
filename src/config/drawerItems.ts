import { USER_ROLE } from "@/constant/role";
import { DrawerItem, TUserRole } from "@/types";
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Settings,
  Users,
  LogOut
} from "lucide-react";

export const drawerItems = (role: TUserRole): DrawerItem[] => {
  const roleMenus: DrawerItem[] = [];

  switch (role) {
    case 'superAdmin': // Matching the hardcoded role in Sidebar
    case USER_ROLE.superAdmin:
    case USER_ROLE.admin:
      roleMenus.push(
        {
          title: "Dashboard",
          path: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "Products",
          path: "/dashboard/products",
          icon: ShoppingBag,
        },
        {
          title: "Orders",
          path: "/dashboard/orders",
          icon: ShoppingCart,
        },
        {
          title: "Customers",
          path: "/dashboard/customers", // Placeholder
          icon: Users,
        }
      );
      break;

    case USER_ROLE.customer:
      roleMenus.push(
        {
          title: "My Orders",
          path: "/dashboard/orders",
          icon: ShoppingCart,
        }
      );
      break;
  }

  const defaultMenu: DrawerItem[] = [
    {
      title: "Settings",
      path: "/dashboard/settings",
      icon: Settings,
    }
  ];

  return [...roleMenus, ...defaultMenu];
};
