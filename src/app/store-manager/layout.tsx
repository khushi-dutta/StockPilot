'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  BarChart3,
  Bell,
  Home,
  Package,
  Users,
  Wrench,
  PanelLeft,
  Video,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';

const navItems = [
  { href: '/store-manager/dashboard', label: 'Dashboard', icon: Home },
  { href: '/store-manager/shelf-analytics', label: 'Shelf Analytics', icon: BarChart3 },
  { href: '/store-manager/employee-management', label: 'Employee Management', icon: Users },
  { href: '/store-manager/stock-management', label: 'Stock Management', icon: Package },
  { href: '/store-manager/alerts', label: 'Alerts', icon: Bell },
  { href: '/store-manager/inventory', label: 'Inventory', icon: AlertCircle },
  { href: '/store-manager/tools', label: 'Tools', icon: Wrench },
  { href: '/store-manager/ar-vr-tour', label: 'AR/VR Tour', icon: Video },
];

export default function StoreManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const getPageTitle = () => {
    const currentItem = navItems.find(item => pathname.startsWith(item.href));
    if (pathname.includes('/employee-management/')) {
        return 'Employee Profile';
    }
    return currentItem ? currentItem.label : 'Dashboard';
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="p-2">
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <Package className="size-6 text-primary" />
              <h2 className="text-lg font-semibold tracking-tight">Store Manager</h2>
            </div>
          </SidebarHeader>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  href={item.href}
                  isActive={pathname.startsWith(item.href)}
                  asChild
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Separator className="my-2" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-2 px-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="person portrait" alt="Store Manager Avatar" />
                  <AvatarFallback>SM</AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-medium">Store Manager</p>
                  <p className="text-xs text-muted-foreground">manager@store.com</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 mb-2">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href="/">Logout</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="md:hidden" />
          <h1 className="flex-1 text-lg font-semibold md:text-2xl">{getPageTitle()}</h1>
          <ThemeToggle />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
