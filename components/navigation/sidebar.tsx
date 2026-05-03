"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  Receipt,
  Truck,
  DollarSign,
  ArrowRightLeft,
  Percent,
  PiggyBank,
  UserCircle,
  FileBarChart,
  Settings,
  User,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

interface NavItem {
  title: string;
  href: string;
  icon: any;
}

const navItems: NavItem[] = [
  {
    title: "แดชบอร์ด",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "บริษัท",
    href: "/companies",
    icon: Building2,
  },
  {
    title: "ลูกค้า",
    href: "/customers",
    icon: Users,
  },
  {
    title: "ใบแจ้งหนี้",
    href: "/invoices",
    icon: FileText,
  },
  {
    title: "บิล",
    href: "/bills",
    icon: Receipt,
  },
  {
    title: "ผู้ขาย",
    href: "/vendors",
    icon: Truck,
  },
  {
    title: "การชำระเงิน",
    href: "/payments",
    icon: DollarSign,
  },
  {
    title: "ธุรกรรม",
    href: "/transactions",
    icon: ArrowRightLeft,
  },
  {
    title: "ภาษี",
    href: "/tax",
    icon: Percent,
  },
  {
    title: "บัญชีธนาคาร",
    href: "/bank-accounts",
    icon: PiggyBank,
  },
  {
    title: "ผู้ใช้งาน",
    href: "/users",
    icon: UserCircle,
  },
  {
    title: "รายงาน",
    href: "/reports",
    icon: FileBarChart,
  },
  {
    title: "ตั้งค่า",
    href: "/settings",
    icon: Settings,
  },
  {
    title: "โปรไฟล์",
    href: "/profile",
    icon: User,
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn("pb-12 w-64", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            ระบบบัญชี
          </h2>
          <div className="space-y-1">
            <ScrollArea className="h-[calc(100vh-8rem)]">
              <nav className="space-y-1 px-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  );
                })}
              </nav>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <div className="pb-12">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                ระบบบัญชี
              </h2>
              <div className="space-y-1">
                <ScrollArea className="h-[calc(100vh-8rem)]">
                  <nav className="space-y-1 px-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground",
                            isActive
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "text-muted-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          {item.title}
                        </Link>
                      );
                    })}
                  </nav>
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
