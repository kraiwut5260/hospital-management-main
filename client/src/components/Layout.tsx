// ============================================================
// LAYOUT — Clinical Precision Design System
// Fixed sidebar (240px navy) + top header + main content
// ============================================================

import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  UserRound,
  ShieldCheck,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  Activity,
  LogOut,
  Settings,
  HelpCircle,
  Building2,
  FileText,
  Pill,
  Stethoscope,
  DoorOpen,
  BarChart3,
  Calendar,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface NavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Employees", icon: Users, href: "/employees" },
  { label: "Patients", icon: UserRound, href: "/patients" },
  { label: "Patient Rights", icon: ShieldCheck, href: "/rights", badge: 3 },
  { label: "Medical Records", icon: FileText, href: "/records" },
  { label: "Medications", icon: Pill, href: "/medications" },
  { label: "Treatment Plans", icon: Stethoscope, href: "/treatment-plans" },
  { label: "Treatment Rooms", icon: DoorOpen, href: "/rooms" },
  { label: "Accounting", icon: BarChart3, href: "/accounting" },
  { label: "Appointments", icon: Calendar, href: "/appointments" },
  { label: "Queue", icon: Users, href: "/queue" },
  { label: "Check-in/Out", icon: LogIn, href: "/checkin" },
];

const secondaryItems = [
  { label: "Departments", Icon: Building2 },
  { label: "Settings", Icon: Settings },
  { label: "Help & Support", Icon: HelpCircle },
];

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  breadcrumb?: string[];
}

export default function Layout({ children, title, breadcrumb }: LayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Sidebar ── */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col w-60 transition-transform duration-200",
          "lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ background: "oklch(0.18 0.07 240)" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 px-5 py-5 border-b"
          style={{ borderColor: "oklch(0.30 0.06 240)" }}
        >
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
            style={{ background: "oklch(0.65 0.18 210)" }}
          >
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-bold leading-tight truncate"
              style={{ color: "oklch(0.95 0.01 240)" }}
            >
              MediCore HMS
            </p>
            <p className="text-xs" style={{ color: "oklch(0.60 0.04 240)" }}>
              Hospital Management
            </p>
          </div>
          <button
            className="ml-auto lg:hidden"
            onClick={() => setSidebarOpen(false)}
            style={{ color: "oklch(0.60 0.04 240)" }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p
            className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest"
            style={{ color: "oklch(0.45 0.04 240)" }}
          >
            Main Menu
          </p>
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150 cursor-pointer",
                    isActive
                      ? "border-l-[3px]"
                      : "border-l-[3px] border-transparent"
                  )}
                  style={
                    isActive
                      ? {
                          background: "oklch(0.65 0.18 210 / 0.15)",
                          color: "oklch(0.72 0.18 210)",
                          borderLeftColor: "oklch(0.65 0.18 210)",
                        }
                      : {
                          color: "oklch(0.72 0.04 240)",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLDivElement).style.background =
                        "oklch(0.26 0.07 240)";
                      (e.currentTarget as HTMLDivElement).style.color =
                        "oklch(0.92 0.015 240)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLDivElement).style.background =
                        "transparent";
                      (e.currentTarget as HTMLDivElement).style.color =
                        "oklch(0.72 0.04 240)";
                    }
                  }}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                      style={{
                        background: "oklch(0.65 0.22 25 / 0.25)",
                        color: "oklch(0.75 0.22 25)",
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}

          <div className="pt-4">
            <p
              className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "oklch(0.45 0.04 240)" }}
            >
              Hospital
            </p>
            {secondaryItems.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-all duration-150 border-l-[3px] border-transparent"
                style={{ color: "oklch(0.72 0.04 240)" }}
                onClick={() => toast.info(`${label} — Feature coming soon`)}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    "oklch(0.26 0.07 240)";
                  (e.currentTarget as HTMLDivElement).style.color =
                    "oklch(0.92 0.015 240)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLDivElement).style.color =
                    "oklch(0.72 0.04 240)";
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </nav>

        {/* User profile */}
        <div
          className="px-4 py-4 border-t"
          style={{ borderColor: "oklch(0.30 0.06 240)" }}
        >
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarFallback
                className="text-xs font-semibold"
                style={{
                  background: "oklch(0.65 0.18 210 / 0.2)",
                  color: "oklch(0.72 0.18 210)",
                }}
              >
                AM
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium truncate"
                style={{ color: "oklch(0.88 0.02 240)" }}
              >
                Admin Manager
              </p>
              <p
                className="text-xs truncate"
                style={{ color: "oklch(0.55 0.04 240)" }}
              >
                admin@hospital.org
              </p>
            </div>
            <button
              onClick={() => toast.info("Logout — Feature coming soon")}
              className="text-slate-500 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Main Content ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center gap-4 px-6 py-3.5 bg-card border-b border-border shrink-0">
          <button
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-muted-foreground">MediCore HMS</span>
            {breadcrumb?.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                <span
                  className={
                    i === breadcrumb.length - 1
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground"
                  }
                >
                  {crumb}
                </span>
              </span>
            ))}
          </div>

          <div className="flex-1" />

          {/* Search */}
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-8 text-sm bg-muted/50 border-transparent focus:border-border"
            />
          </div>

          {/* Notifications */}
          <button
            className="relative p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={() => toast.info("Notifications — Feature coming soon")}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-md p-1.5 hover:bg-muted transition-colors">
                <Avatar className="w-7 h-7">
                  <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                    AM
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden md:block">Admin</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => toast.info("Profile — Feature coming soon")}>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info("Settings — Feature coming soon")}>
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => toast.info("Logout — Feature coming soon")}
              >
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
