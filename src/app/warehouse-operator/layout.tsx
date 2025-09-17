'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertCircle,
  Bot,
  Boxes,
  Home,
  Map,
  Thermometer,
  Users,
  Wrench,
  PanelLeft,
  Route,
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
import { ThemeToggle } from '@/components/theme-toggle';

const navItems = [
  { href: '/warehouse-operator/dashboard', label: 'Dashboard', icon: Home },
  { href: '/warehouse-operator/cold-chain-monitoring', label: 'Cold Chain Monitoring', icon: Thermometer },
  { href: '/warehouse-operator/inventory', label: 'Inventory', icon: Boxes },
  { href: '/warehouse-operator/restocking-engine', label: 'Restocking Engine', icon: Bot },
  { href: '/warehouse-operator/route-optimization', label: 'Route Optimization', icon: Route },
  { href: '/warehouse-operator/employee-data', label: 'Employee Data', icon: Users },
  { href: '/warehouse-operator/tools', label: 'Tools', icon: Wrench },
  { href: '/warehouse-operator/warehouse-map', label: 'Warehouse Map', icon: Map },
  { href: '/warehouse-operator/alerts', label: 'Alerts', icon: AlertCircle },
];

export default function WarehouseOperatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const getPageTitle = () => {
    const currentItem = navItems.find(item => pathname.startsWith(item.href));
    return currentItem ? currentItem.label : 'Dashboard';
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="p-2">
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <Boxes className="size-6 text-primary" />
              <h2 className="text-lg font-semibold tracking-tight">Warehouse</h2>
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
                  <AvatarImage src="https://placehold.co/100x100.png" alt="@shadcn" />
                  <AvatarFallback>WO</AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-medium">Warehouse Op</p>
                  <p className="text-xs text-muted-foreground">operator@warehouse.com</p>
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
