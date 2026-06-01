// ============================================================
// TREATMENT PLANS — Clinical Precision Design System
// Doctor treatment plans: objectives, interventions, progress
// ============================================================

import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Search,
  Plus,
  Eye,
  Edit2,
  Trash2,
  ChevronUp,
  ChevronDown,
  X,
  Stethoscope,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  Target,
  AlertCircle,
  Zap,
  TrendingUp,
  FileText,
  Users,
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
  treatmentPlans as initialPlans,
  TreatmentPlan,
  TreatmentStatus,
  Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const treatmentStatuses: TreatmentStatus[] = ["Active", "On Hold", "Completed", "Discontinued"];

const departments: Department[] = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Emergency",
  "Orthopedics",
  "Oncology",
  "Radiology",
  "Surgery",
  "ICU",
  "Administration",
];

const statusColors: Record<TreatmentStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  "On Hold": "bg-amber-100 text-amber-700",
  Completed: "bg-slate-100 text-slate-700",
  Discontinued: "bg-red-100 text-red-700",
};

const statusIcons: Record<TreatmentStatus, React.ComponentType<{ className?: string }>> = {
  Active: CheckCircle2,
  "On Hold": Clock,
  Completed: CheckCircle2,
  Discontinued: AlertCircle,
};

// ── Treatment Plan Modal ─────────────────────────────────────
function TreatmentPlanModal({
  plan,
  mode,
  onClose,
  onSave,
}: {
  plan: TreatmentPlan | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (p: TreatmentPlan) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<TreatmentPlan>>(
    plan || {
      status: "Active",
      objectives: [],
      interventions: [],
      medications: [],
      procedures: [],
    }
  );

  const handleChange = (field: keyof TreatmentPlan, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: "objectives" | "interventions" | "medications" | "procedures", index: number, value: string) => {
    setForm((prev) => {
      const arr = [...(prev[field] || [])] as string[];
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
  };

  const addArrayItem = (field: "objectives" | "interventions" | "medications" | "procedures") => {
    setForm((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), ""],
    }));
  };

  const removeArrayItem = (field: "objectives" | "interventions" | "medications" | "procedures", index: number) => {
    setForm((prev) => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.diagnosis || !form.doctorName || !form.startDate) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newPlan: TreatmentPlan = {
      id: plan?.id || `TP-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      doctorId: form.doctorId || `EMP-${String(Date.now()).slice(-3)}`,
      doctorName: form.doctorName!,
      diagnosis: form.diagnosis!,
      objectives: form.objectives || [],
      interventions: form.interventions || [],
      medications: form.medications || [],
      procedures: form.procedures,
      startDate: form.startDate!,
      expectedEndDate: form.expectedEndDate || "",
      actualEndDate: form.actualEndDate,
      status: form.status as TreatmentStatus,
      progressNotes: form.progressNotes,
      outcomes: form.outcomes,
      department: form.department as Department,
    };
    onSave(newPlan);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Create Treatment Plan"
              : mode === "edit"
              ? "Edit Treatment Plan"
              : "Treatment Plan Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && plan && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{plan.diagnosis}</h3>
                  <p className="text-sm text-muted-foreground">
                    Plan ID: <span className="font-mono font-semibold text-foreground">{plan.id}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[plan.status]
                    )}
                  >
                    {plan.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: "Patient", value: plan.patientName },
                { icon: FileText, label: "Patient ID", value: plan.patientId },
                { icon: Stethoscope, label: "Doctor", value: plan.doctorName },
                { icon: Calendar, label: "Start Date", value: plan.startDate },
                { icon: Calendar, label: "Expected End", value: plan.expectedEndDate },
                { icon: Calendar, label: "Actual End", value: plan.actualEndDate || "Ongoing" },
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

            {/* Objectives */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Target className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Treatment Objectives
                </p>
              </div>
              <ul className="space-y-2">
                {plan.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interventions */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Zap className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Clinical Interventions
                </p>
              </div>
              <ul className="space-y-2">
                {plan.interventions.map((int, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{int}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Medications */}
            {plan.medications.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Medications
                </p>
                <div className="flex flex-wrap gap-2">
                  {plan.medications.map((med, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                      {med}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Procedures */}
            {plan.procedures && plan.procedures.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Procedures
                </p>
                <div className="flex flex-wrap gap-2">
                  {plan.procedures.map((proc, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 font-medium">
                      {proc}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Progress Notes */}
            {plan.progressNotes && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Progress Notes
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  {plan.progressNotes}
                </p>
              </div>
            )}

            {/* Outcomes */}
            {plan.outcomes && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Outcomes
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-emerald-50 border border-emerald-200 p-3 rounded-lg">
                  {plan.outcomes}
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
                { field: "doctorName", label: "Doctor Name *", type: "text", placeholder: "Dr. Smith" },
                { field: "doctorId", label: "Doctor ID", type: "text", placeholder: "EMP-001" },
                { field: "startDate", label: "Start Date *", type: "date" },
                { field: "expectedEndDate", label: "Expected End Date", type: "date" },
                { field: "actualEndDate", label: "Actual End Date", type: "date" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => handleChange(field as keyof TreatmentPlan, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Status
                </Label>
                <Select
                  value={(form as any).status || ""}
                  onValueChange={(v) => handleChange("status", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {treatmentStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Diagnosis *
              </Label>
              <Input
                placeholder="Primary diagnosis..."
                value={form.diagnosis || ""}
                onChange={(e) => handleChange("diagnosis", e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Objectives */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Treatment Objectives
                </Label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs"
                  onClick={() => addArrayItem("objectives")}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              <div className="space-y-2">
                {(form.objectives || []).map((obj, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="Objective..."
                      value={obj}
                      onChange={(e) => handleArrayChange("objectives", i, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => removeArrayItem("objectives", i)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interventions */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Clinical Interventions
                </Label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs"
                  onClick={() => addArrayItem("interventions")}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              <div className="space-y-2">
                {(form.interventions || []).map((int, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="Intervention..."
                      value={int}
                      onChange={(e) => handleArrayChange("interventions", i, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => removeArrayItem("interventions", i)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Medications */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Medications
                </Label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs"
                  onClick={() => addArrayItem("medications")}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              <div className="space-y-2">
                {(form.medications || []).map((med, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="Medication name..."
                      value={med}
                      onChange={(e) => handleArrayChange("medications", i, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => removeArrayItem("medications", i)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Progress Notes
              </Label>
              <Textarea
                placeholder="Clinical progress and observations..."
                value={form.progressNotes || ""}
                onChange={(e) => handleChange("progressNotes", e.target.value)}
                className="mt-1 resize-none"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Outcomes
              </Label>
              <Textarea
                placeholder="Treatment outcomes and results..."
                value={form.outcomes || ""}
                onChange={(e) => handleChange("outcomes", e.target.value)}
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
              {mode === "add" ? "Create Plan" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function TreatmentPlans() {
  const [plans, setPlans] = useState<TreatmentPlan[]>(initialPlans);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [sortField, setSortField] = useState<keyof TreatmentPlan>("startDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedPlan, setSelectedPlan] = useState<TreatmentPlan | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = plans
    .filter((p) => {
      const q = search.toLowerCase();
      return (
        (p.patientName.toLowerCase().includes(q) ||
          p.diagnosis.toLowerCase().includes(q) ||
          p.doctorName.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)) &&
        (filterStatus === "all" || p.status === filterStatus) &&
        (filterDept === "all" || p.department === filterDept)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof TreatmentPlan) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (p: TreatmentPlan) => {
    if (modalMode === "add") {
      setPlans((prev) => [p, ...prev]);
      toast.success("Treatment plan created successfully.");
    } else {
      setPlans((prev) => prev.map((x) => (x.id === p.id ? p : x)));
      toast.success("Treatment plan updated.");
    }
    setModalMode(null);
    setSelectedPlan(null);
  };

  const handleDelete = (p: TreatmentPlan) => {
    setPlans((prev) => prev.filter((x) => x.id !== p.id));
    toast.success("Treatment plan deleted.");
  };

  const SortIcon = ({ field }: { field: keyof TreatmentPlan }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: plans.length,
    active: plans.filter((p) => p.status === "Active").length,
    completed: plans.filter((p) => p.status === "Completed").length,
    onHold: plans.filter((p) => p.status === "On Hold").length,
  };

  return (
    <Layout title="Treatment Plans" breadcrumb={["Doctor Treatment Plans"]}>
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
              backgroundImage: `url("https://d2xsxph8kpxj0f.cloudfront.net/310519663662224399/nKdzqQJiTQXiQhujwHMEMV/hospital-hero-bg-fAxaw6VVjp7k9BqcnM7MYo.webp")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold mb-1" style={{ color: "oklch(0.95 0.01 240)" }}>
                Doctor Treatment Plans
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Comprehensive treatment planning and patient care management
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedPlan(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New Plan
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Plans", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Active", value: stats.active, color: "#10b981", status: "Active" },
            { label: "Completed", value: stats.completed, color: "#94a3b8", status: "Completed" },
            { label: "On Hold", value: stats.onHold, color: "#f59e0b", status: "On Hold" },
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
                placeholder="Search by patient, doctor, diagnosis, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-52 h-9">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {treatmentStatuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || filterStatus !== "all" || filterDept !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterStatus("all");
                  setFilterDept("all");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Plans Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("diagnosis")} className="flex items-center gap-1">
                    Diagnosis <SortIcon field="diagnosis" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("patientName")} className="flex items-center gap-1">
                    Patient <SortIcon field="patientName" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Doctor</th>
                <th className="px-5 py-3 text-left">Department</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("startDate")} className="flex items-center gap-1">
                    Started <SortIcon field="startDate" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((plan) => {
                const StatusIcon = statusIcons[plan.status];
                return (
                  <tr key={plan.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Stethoscope className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{plan.diagnosis}</p>
                          <p className="text-xs text-muted-foreground font-mono">{plan.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-foreground">{plan.patientName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{plan.patientId}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{plan.doctorName}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-100 text-slate-700">
                        {plan.department}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                      {plan.startDate}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[plan.status])}>
                          {plan.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedPlan(plan);
                            setModalMode("view");
                          }}
                        >
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedPlan(plan);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(plan)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Stethoscope className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No treatment plans found
              </p>
              <p className="text-sm text-muted-foreground">
                No plans match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <TreatmentPlanModal
          plan={selectedPlan}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedPlan(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
