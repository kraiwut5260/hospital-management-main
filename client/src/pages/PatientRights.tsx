// ============================================================
// PATIENT RIGHTS — Clinical Precision Design System
// Rights protection: case tracking, violations, resolutions
// ============================================================

import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Search,
  Plus,
  Download,
  Eye,
  Edit2,
  Trash2,
  ChevronUp,
  ChevronDown,
  X,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  User,
  Calendar,
  Tag,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  patientRights as initialRights,
  PatientRight,
  RightsCategory,
  RightsStatus,
  rightsStatusColors,
  priorityColors,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const categories: RightsCategory[] = [
  "Privacy & Confidentiality",
  "Informed Consent",
  "Access to Records",
  "Non-Discrimination",
  "Complaint & Grievance",
  "Treatment Refusal",
];

const statuses: RightsStatus[] = ["Compliant", "Under Review", "Violation", "Resolved"];
const priorities = ["Low", "Medium", "High", "Critical"];

function StatusIcon({ status }: { status: RightsStatus }) {
  const icons: Record<RightsStatus, React.ReactNode> = {
    Compliant: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
    "Under Review": <Clock className="w-4 h-4 text-amber-500" />,
    Violation: <ShieldX className="w-4 h-4 text-red-500" />,
    Resolved: <CheckCircle2 className="w-4 h-4 text-slate-400" />,
  };
  return <>{icons[status]}</>;
}

// ── Rights Modal ─────────────────────────────────────────────
function RightsModal({
  right,
  mode,
  onClose,
  onSave,
}: {
  right: PatientRight | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (r: PatientRight) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<PatientRight>>(
    right || {
      status: "Under Review",
      priority: "Medium",
      category: "Informed Consent",
    }
  );

  const handleChange = (field: keyof PatientRight, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.description || !form.assignedTo) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newRight: PatientRight = {
      id: right?.id || `RGT-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      category: form.category as RightsCategory,
      description: form.description!,
      status: form.status as RightsStatus,
      reportedDate: form.reportedDate || new Date().toISOString().split("T")[0],
      resolvedDate: form.resolvedDate,
      assignedTo: form.assignedTo!,
      priority: form.priority as "Low" | "Medium" | "High" | "Critical",
      notes: form.notes,
    };
    onSave(newRight);
  };

  const categoryIcons: Record<RightsCategory, string> = {
    "Privacy & Confidentiality": "🔒",
    "Informed Consent": "📋",
    "Access to Records": "📁",
    "Non-Discrimination": "⚖️",
    "Complaint & Grievance": "📣",
    "Treatment Refusal": "🚫",
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Report Rights Issue"
              : mode === "edit"
              ? "Edit Rights Case"
              : "Rights Case Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && right && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{categoryIcons[right.category]}</span>
                    <h3 className="text-base font-bold text-foreground">{right.category}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">Case ID: <span className="font-mono font-semibold text-foreground">{right.id}</span></p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      rightsStatusColors[right.status]
                    )}
                  >
                    {right.status}
                  </span>
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      priorityColors[right.priority]
                    )}
                  >
                    {right.priority} Priority
                  </span>
                </div>
              </div>
            </div>

            {/* Violation Alert */}
            {right.status === "Violation" && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
                <ShieldX className="w-4 h-4 text-red-600 shrink-0" />
                <p className="text-sm text-red-700 font-medium">
                  Rights Violation — Immediate action required
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: User, label: "Patient Name", value: right.patientName },
                { icon: Tag, label: "Patient ID", value: right.patientId },
                { icon: User, label: "Assigned To", value: right.assignedTo },
                { icon: Calendar, label: "Reported Date", value: right.reportedDate },
                { icon: Calendar, label: "Resolved Date", value: right.resolvedDate || "Pending" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-primary/8 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium text-foreground font-mono">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </p>
              </div>
              <p className="text-sm text-foreground leading-relaxed bg-muted/30 p-3 rounded-lg">
                {right.description}
              </p>
            </div>

            {/* Notes */}
            {right.notes && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Case Notes
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {right.notes}
                </p>
              </div>
            )}
          </div>
        )}

        {!isView && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { field: "patientName", label: "Patient Name *", type: "text", placeholder: "John Smith" },
                { field: "patientId", label: "Patient ID", type: "text", placeholder: "PAT-001" },
                { field: "assignedTo", label: "Assigned To *", type: "text", placeholder: "Dr. Smith" },
                { field: "reportedDate", label: "Reported Date", type: "date" },
                { field: "resolvedDate", label: "Resolved Date", type: "date" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => handleChange(field as keyof PatientRight, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}

              {[
                { field: "category", label: "Category", options: categories },
                { field: "status", label: "Status", options: statuses },
                { field: "priority", label: "Priority", options: priorities },
              ].map(({ field, label, options }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Select
                    value={(form as any)[field] || ""}
                    onValueChange={(v) => handleChange(field as keyof PatientRight, v)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder={`Select ${label}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((o) => (
                        <SelectItem key={o} value={o}>{o}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Description *
              </Label>
              <Textarea
                placeholder="Describe the rights issue in detail..."
                value={form.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                className="mt-1 resize-none"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Case Notes
              </Label>
              <Textarea
                placeholder="Additional notes, actions taken..."
                value={form.notes || ""}
                onChange={(e) => handleChange("notes", e.target.value)}
                className="mt-1 resize-none"
                rows={3}
              />
            </div>
          </div>
        )}

        {!isView && (
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSubmit}>
              {mode === "add" ? "Report Issue" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function PatientRights() {
  const [rights, setRights] = useState<PatientRight[]>(initialRights);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortField, setSortField] = useState<keyof PatientRight>("reportedDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedRight, setSelectedRight] = useState<PatientRight | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = rights
    .filter((r) => {
      const q = search.toLowerCase();
      return (
        (r.patientName.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)) &&
        (filterStatus === "all" || r.status === filterStatus) &&
        (filterCategory === "all" || r.category === filterCategory) &&
        (filterPriority === "all" || r.priority === filterPriority)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof PatientRight) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (r: PatientRight) => {
    if (modalMode === "add") {
      setRights((prev) => [r, ...prev]);
      toast.success("Rights case reported successfully.");
    } else {
      setRights((prev) => prev.map((x) => (x.id === r.id ? r : x)));
      toast.success("Rights case updated.");
    }
    setModalMode(null);
    setSelectedRight(null);
  };

  const handleDelete = (r: PatientRight) => {
    setRights((prev) => prev.filter((x) => x.id !== r.id));
    toast.success("Rights case removed.");
  };

  const SortIcon = ({ field }: { field: keyof PatientRight }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: rights.length,
    violations: rights.filter((r) => r.status === "Violation").length,
    underReview: rights.filter((r) => r.status === "Under Review").length,
    resolved: rights.filter((r) => r.status === "Resolved").length,
    compliant: rights.filter((r) => r.status === "Compliant").length,
  };

  return (
    <Layout title="Patient Rights" breadcrumb={["Patient Rights & Protection"]}>
      <div className="p-6 space-y-5">
        {/* Hero Banner */}
        <div
          className="relative rounded-xl overflow-hidden p-6"
          style={{
            background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.28 0.08 230) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `url("https://d2xsxph8kpxj0f.cloudfront.net/310519663662224399/nKdzqQJiTQXiQhujwHMEMV/patient-rights-banner-mzYzM2xn7SqngEzxFB9vUu.webp")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold mb-1" style={{ color: "oklch(0.95 0.01 240)" }}>
                Patient Rights & Protection
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Every patient has the right to safe, respectful, and informed care
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedRight(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Report Issue
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total Cases", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Violations", value: stats.violations, color: "#ef4444", status: "Violation" },
            { label: "Under Review", value: stats.underReview, color: "#f59e0b", status: "Under Review" },
            { label: "Resolved", value: stats.resolved, color: "#94a3b8", status: "Resolved" },
            { label: "Compliant", value: stats.compliant, color: "#10b981", status: "Compliant" },
          ].map(({ label, value, color, status }) => (
            <button
              key={label}
              className={cn(
                "clinical-card p-3 text-left transition-all duration-150 hover:shadow-md",
                filterStatus === status && "ring-2 ring-primary"
              )}
              onClick={() => setFilterStatus(status)}
            >
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold font-mono" style={{ color }}>
                {value}
              </p>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="clinical-card p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient, ID, or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-52 h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-36 h-9">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                {priorities.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || filterStatus !== "all" || filterCategory !== "all" || filterPriority !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterStatus("all");
                  setFilterCategory("all");
                  setFilterPriority("all");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((right) => (
            <div
              key={right.id}
              className={cn(
                "clinical-card p-4 hover:shadow-md transition-all duration-150 cursor-pointer",
                right.status === "Violation" && "border-l-4 border-l-red-500",
                right.status === "Under Review" && "border-l-4 border-l-amber-500",
                right.status === "Resolved" && "border-l-4 border-l-slate-300",
                right.status === "Compliant" && "border-l-4 border-l-emerald-500"
              )}
              onClick={() => {
                setSelectedRight(right);
                setModalMode("view");
              }}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <StatusIcon status={right.status} />
                  <span className="text-xs font-mono text-muted-foreground">{right.id}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium",
                      priorityColors[right.priority]
                    )}
                  >
                    {right.priority}
                  </span>
                </div>
              </div>

              {/* Category */}
              <div className="mb-2">
                <span className="text-xs font-semibold text-primary bg-primary/8 px-2 py-0.5 rounded">
                  {right.category}
                </span>
              </div>

              {/* Patient */}
              <p className="text-sm font-semibold text-foreground mb-1">{right.patientName}</p>

              {/* Description */}
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                {right.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium",
                      rightsStatusColors[right.status]
                    )}
                  >
                    {right.status}
                  </span>
                </div>
                <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                    onClick={() => {
                      setSelectedRight(right);
                      setModalMode("edit");
                    }}
                  >
                    <Edit2 className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(right)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-mono">
                Reported: {right.reportedDate} · {right.assignedTo}
              </p>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-3 flex flex-col items-center justify-center py-16 text-center">
              <ShieldCheck className="w-12 h-12 text-emerald-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No cases found
              </p>
              <p className="text-sm text-muted-foreground">
                All patient rights are being upheld, or no cases match your filters.
              </p>
            </div>
          )}
        </div>

        {/* Rights Charter */}
        <div className="clinical-card p-6">
          <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Patient Rights Charter
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: "🔒",
                title: "Privacy & Confidentiality",
                desc: "All patient information is protected and kept strictly confidential.",
              },
              {
                icon: "📋",
                title: "Informed Consent",
                desc: "Patients have the right to receive complete information before any procedure.",
              },
              {
                icon: "📁",
                title: "Access to Records",
                desc: "Patients may access their own medical records upon request.",
              },
              {
                icon: "⚖️",
                title: "Non-Discrimination",
                desc: "Care is provided without discrimination based on race, gender, religion, or status.",
              },
              {
                icon: "📣",
                title: "Complaint & Grievance",
                desc: "Patients have the right to file complaints without fear of retaliation.",
              },
              {
                icon: "🚫",
                title: "Treatment Refusal",
                desc: "Patients may refuse treatment and must be informed of the consequences.",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <span className="text-xl shrink-0">{icon}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalMode && (
        <RightsModal
          right={selectedRight}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedRight(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
