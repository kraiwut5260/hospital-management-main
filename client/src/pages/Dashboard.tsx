// ============================================================
// DASHBOARD — Clinical Precision Design System
// Stats, charts, recent patients, and activity feed
// ============================================================

import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import {
  Users,
  UserRound,
  ShieldCheck,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Bed,
  Stethoscope,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  dashboardStats,
  patients,
  patientRights,
  statusColors,
  rightsStatusColors,
  priorityColors,
} from "@/lib/data";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

// ── Chart Data ──────────────────────────────────────────────
const admissionsData = [
  { month: "Nov", admissions: 142, discharges: 128 },
  { month: "Dec", admissions: 158, discharges: 145 },
  { month: "Jan", admissions: 134, discharges: 139 },
  { month: "Feb", admissions: 167, discharges: 155 },
  { month: "Mar", admissions: 189, discharges: 172 },
  { month: "Apr", admissions: 175, discharges: 168 },
  { month: "May", admissions: 201, discharges: 185 },
];

const departmentData = [
  { dept: "Cardio", patients: 42 },
  { dept: "Neuro", patients: 28 },
  { dept: "Peds", patients: 35 },
  { dept: "Emerg", patients: 67 },
  { dept: "Ortho", patients: 23 },
  { dept: "Onco", patients: 31 },
  { dept: "ICU", patients: 18 },
  { dept: "Surgery", patients: 44 },
];

const rightsDistribution = [
  { name: "Compliant", value: 1, color: "#10b981" },
  { name: "Under Review", value: 2, color: "#f59e0b" },
  { name: "Violation", value: 1, color: "#ef4444" },
  { name: "Resolved", value: 3, color: "#94a3b8" },
];

// ── Stat Card ────────────────────────────────────────────────
interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: number; up: boolean };
  accentColor: string;
  subtitle?: string;
  delay?: number;
}

function StatCard({ title, value, icon: Icon, trend, accentColor, subtitle, delay = 0 }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === "number" ? value : parseInt(String(value));

  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const increment = numericValue / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <div
      className="stat-card animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, borderTopColor: accentColor }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-foreground font-mono">
            {displayValue.toLocaleString()}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <div
          className="p-2.5 rounded-lg"
          style={{ background: `${accentColor}18` }}
        >
          <span style={{ color: accentColor, display: 'flex' }}>
            <Icon className="w-5 h-5" />
          </span>
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 mt-3">
          {trend.up ? (
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
          )}
          <span
            className={cn(
              "text-xs font-semibold",
              trend.up ? "text-emerald-600" : "text-red-600"
            )}
          >
            {trend.value}%
          </span>
          <span className="text-xs text-muted-foreground">vs last month</span>
        </div>
      )}
    </div>
  );
}

// ── Main Dashboard ───────────────────────────────────────────
export default function Dashboard() {
  const recentPatients = patients.slice(0, 5);
  const recentRights = patientRights.filter(
    (r) => r.status === "Under Review" || r.status === "Violation"
  );

  return (
    <Layout title="Dashboard" breadcrumb={["Dashboard"]}>
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden px-6 py-8"
        style={{
          background: "linear-gradient(135deg, oklch(0.18 0.07 240) 0%, oklch(0.25 0.08 230) 50%, oklch(0.28 0.10 220) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("https://d2xsxph8kpxj0f.cloudfront.net/310519663662224399/nKdzqQJiTQXiQhujwHMEMV/hospital-hero-bg-fAxaw6VVjp7k9BqcnM7MYo.webp")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="status-dot active"
            />
            <span className="text-xs font-medium" style={{ color: "oklch(0.65 0.18 210)" }}>
              System Online
            </span>
          </div>
          <h1
            className="text-2xl font-bold mb-1"
            style={{ color: "oklch(0.95 0.01 240)" }}
          >
            Good morning, Admin
          </h1>
          <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
            Thursday, May 15, 2026 — Here's your hospital overview
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Employees"
            value={dashboardStats.totalEmployees}
            icon={Users}
            trend={{ value: 4.2, up: true }}
            accentColor="#3b82f6"
            subtitle={`${dashboardStats.activeEmployees} active`}
            delay={0}
          />
          <StatCard
            title="Total Patients"
            value={dashboardStats.totalPatients}
            icon={UserRound}
            trend={{ value: 12.5, up: true }}
            accentColor="#0ea5e9"
            subtitle={`${dashboardStats.admittedPatients} admitted`}
            delay={50}
          />
          <StatCard
            title="Critical Cases"
            value={dashboardStats.criticalPatients}
            icon={Activity}
            accentColor="#ef4444"
            subtitle="Requires immediate attention"
            delay={100}
          />
          <StatCard
            title="Rights Issues"
            value={dashboardStats.openRightsIssues}
            icon={ShieldCheck}
            accentColor="#f59e0b"
            subtitle={`${dashboardStats.resolvedRights} resolved`}
            delay={150}
          />
        </div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Admissions Chart */}
          <div className="clinical-card p-5 lg:col-span-2 animate-fade-in-up animate-fade-in-up-delay-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Patient Admissions & Discharges
                </h3>
                <p className="text-xs text-muted-foreground">Last 7 months</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" />
                  Admissions
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-teal-400 inline-block" />
                  Discharges
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={admissionsData}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="disGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="admissions" stroke="#3b82f6" strokeWidth={2} fill="url(#admGrad)" />
                <Area type="monotone" dataKey="discharges" stroke="#2dd4bf" strokeWidth={2} fill="url(#disGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Rights Distribution */}
          <div className="clinical-card p-5 animate-fade-in-up animate-fade-in-up-delay-3">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-foreground">
                Patient Rights Status
              </h3>
              <p className="text-xs text-muted-foreground">Current distribution</p>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={rightsDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {rightsDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {rightsDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm inline-block"
                      style={{ background: item.color }}
                    />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold font-mono text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Department Bar Chart ── */}
        <div className="clinical-card p-5 animate-fade-in-up animate-fade-in-up-delay-3">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Patients by Department
              </h3>
              <p className="text-xs text-muted-foreground">Current census</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={departmentData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="patients" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ── Bottom Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Patients */}
          <div className="clinical-card animate-fade-in-up animate-fade-in-up-delay-4">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">
                Recent Patients
              </h3>
              <Link href="/patients">
                <Button variant="ghost" size="sm" className="text-xs h-7 text-primary">
                  View All
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-muted/40 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{
                      background: "oklch(0.65 0.18 210 / 0.12)",
                      color: "oklch(0.45 0.18 210)",
                    }}
                  >
                    {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {patient.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {patient.diagnosis}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full font-medium",
                        statusColors[patient.status]
                      )}
                    >
                      {patient.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                      {patient.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rights Alerts */}
          <div className="clinical-card animate-fade-in-up animate-fade-in-up-delay-4">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">
                Rights Alerts
              </h3>
              <Link href="/rights">
                <Button variant="ghost" size="sm" className="text-xs h-7 text-primary">
                  View All
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recentRights.map((right) => (
                <div
                  key={right.id}
                  className="flex items-start gap-3 px-5 py-3 hover:bg-muted/40 transition-colors"
                >
                  <div
                    className={cn(
                      "mt-0.5 p-1.5 rounded-md shrink-0",
                      right.status === "Violation"
                        ? "bg-red-100"
                        : "bg-amber-100"
                    )}
                  >
                    <AlertTriangle
                      className={cn(
                        "w-3.5 h-3.5",
                        right.status === "Violation"
                          ? "text-red-600"
                          : "text-amber-600"
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-medium text-foreground truncate">
                        {right.patientName}
                      </p>
                      <span
                        className={cn(
                          "text-xs px-1.5 py-0.5 rounded-full font-medium shrink-0",
                          priorityColors[right.priority]
                        )}
                      >
                        {right.priority}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {right.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 font-mono">
                      {right.category}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium shrink-0",
                      rightsStatusColors[right.status]
                    )}
                  >
                    {right.status}
                  </span>
                </div>
              ))}
              {recentRights.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No active rights issues
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Quick Stats Footer ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Beds Available", value: "47/120", Icon: Bed, color: "#10b981" },
            { label: "Surgeries Today", value: "8", Icon: Stethoscope, color: "#3b82f6" },
            { label: "Avg Wait Time", value: "24 min", Icon: Clock, color: "#f59e0b" },
            { label: "Recovery Rate", value: "94.2%", Icon: TrendingUp, color: "#8b5cf6" },
          ].map(({ label, value, Icon, color }, i) => (
            <div
              key={label}
              className="clinical-card p-4 flex items-center gap-3 animate-fade-in-up"
              style={{ animationDelay: `${i * 50 + 200}ms` }}
            >
              <div
                className="p-2 rounded-lg shrink-0"
                style={{ background: `${color}18` }}
              >
                <span style={{ color, display: 'flex' }}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-base font-bold font-mono text-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
