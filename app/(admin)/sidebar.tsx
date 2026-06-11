import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { LayoutDashboard, ShoppingBag, Users } from "lucide-react";

const items = [
  { title: "Beverage menu", url: "/admin/products", icon: LayoutDashboard },
  { title: "Orders", url: "/admin/orders", icon: ShoppingBag },
  { title: "Users", url: "/admin/users", icon: Users },
];
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-5">
        <Link href="/" className="block">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
            THE LIQUOR
          </span>
          <span className="text-[9px] text-zinc-600 uppercase tracking-widest block mt-0.5">
            Admin panel
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[9px] uppercase tracking-widest text-zinc-600">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <Link
                      href={item.url}
                      className="flex items-center gap-3 w-full"
                    >
                      <item.icon size={15} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 py-4 border-t border-white/[0.06]">
        <span className="text-[9px] text-zinc-700 uppercase tracking-widest">
          Est. 2026
        </span>
      </SidebarFooter>
    </Sidebar>
  );
}
