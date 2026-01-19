'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Landmark,
  PiggyBank,
  ReceiptText,
  Target,
  BadgeDollarSign,
} from 'lucide-react';
import type { NavItem } from '@/lib/types';

const navItems: NavItem[] = [
  { href: '/dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { href: '/debt', title: 'Debt Planner', icon: Landmark },
  { href: '/budget', title: 'Budgeting', icon: PiggyBank },
  { href: '/expenses', title: 'Expenses', icon: ReceiptText },
  { href: '/credit', title: 'Credit Score', icon: Target },
];

export default function SiteSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="hidden border-r bg-card text-card-foreground md:block"
    >
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5"
          aria-label="DebtVictory Home"
        >
          <BadgeDollarSign className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            DebtVictory
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.title, side: 'right', align: 'center' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
