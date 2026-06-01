// ============================================================
// PATIENT CHECK-IN / CHECK-OUT — Clinical Precision Design System
// Visit tracking, check-in/out management, insurance processing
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
  LogIn,
  LogOut,
  Clock,
  User,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  CreditCard,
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
import {
  patientVisits as initialVisits,
  PatientVisit,
  VisitStatus,
  Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const visitStatuses: VisitStatus[] = ["Checked In", "In Progress", "Checked Out", "Cancelled"];
const visitTypes = ["Outpatient", "Inpatient", "Emergency"];
const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics", "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];

const statusColors: Record<VisitStatus, string> = {
  "Checked In": "bg-blue-100 text-blue-700",
  "In Progress": "bg-amber-100 text-amber-700",
  "Checked Out": "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const statusIcons: Record<VisitStatus, React.ComponentType<{ className?: string }>> = {
  "Checked In": LogIn,
  "In Progress": Clock,
  "Checked Out": LogOut,
  Cancelled: AlertCircle,
};

// ── Check-in/Out Modal ───────────────────────────────────────
function VisitModal({
  visit,
  mode,
  onClose,
  onSave,
}: {
  visit: PatientVisit | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (v: PatientVisit) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<PatientVisit>>(
    visit || {
      status: "Checked In",
      visitType: "Outpatient",
    }
  );

  const handleChange = (field: keyof PatientVisit, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.department || !form.checkInTime || !form.visitReason) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newVisit: PatientVisit = {
      id: visit?.id || `VIS-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      department: form.department as Department,
      visitType: form.visitType as any,
      checkInTime: form.checkInTime!,
      checkOutTime: form.checkOutTime,
      status: form.status as VisitStatus,
      doctorName: form.doctorName,
      visitReason: form.visitReason!,
      roomNumber: form.roomNumber,
      insuranceId: form.insuranceId,
      copay: form.copay,
      notes: form.notes,
    };
    onSave(newVisit);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LogIn className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Create Patient Visit"
              : mode === "edit"
              ? "Edit Patient Visit"
              : "Visit Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && visit && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{visit.patientName}</h3>
                  <p className="text-sm text-muted-foreground">
                    ID: <span className="font-mono font-semibold text-foreground">{visit.id}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[visit.status]
                    )}
                  >
                    {visit.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Visit Details */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: LogIn, label: "Check-in Time", value: visit.checkInTime },
                { icon: LogOut, label: "Check-out Time", value: visit.checkOutTime || "In progress" },
                { icon: User, label: "Patient", value: visit.patientName },
                { icon: Stethoscope, label: "Doctor", value: visit.doctorName || "Not assigned" },
                { icon: Stethoscope, label: "Department", value: visit.department },
                { icon: Clock, label: "Visit Type", value: visit.visitType },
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

            {/* Insurance & Copay */}
            {(visit.insuranceId || visit.copay) && (
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-xs font-semibold text-blue-700 mb-2">💳 Insurance Info</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {visit.insuranceId && (
                    <div>
                      <p className="text-xs text-blue-600">Insurance ID</p>
                      <p className="font-mono text-foreground">{visit.insuranceId}</p>
                    </div>
                  )}
                  {visit.copay && (
                    <div>
                      <p className="text-xs text-blue-600">Copay</p>
                      <p className="font-mono text-foreground">${visit.copay.toFixed(2)}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Reason */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Visit Reason
              </p>
              <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                {visit.visitReason}
              </p>
            </div>

            {/* Notes */}
            {visit.notes && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {visit.notes}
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
                { field: "doctorName", label: "Doctor Name", type: "text", placeholder: "Dr. Sarah Johnson" },
                { field: "roomNumber", label: "Room Number", type: "text", placeholder: "CARD-201" },
                { field: "checkInTime", label: "Check-in Time *", type: "datetime-local" },
                { field: "checkOutTime", label: "Check-out Time", type: "datetime-local" },
                { field: "insuranceId", label: "Insurance ID", type: "text", placeholder: "INS-12345" },
                { field: "copay", label: "Copay Amount", type: "number", placeholder: "25.00", step: "0.01" },
                { field: "visitReason", label: "Visit Reason *", type: "text", placeholder: "Reason for visit" },
              ].map(({ field, label, type, placeholder, step }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    step={step}
                    value={(form as any)[field] || ""}
                    onChange={(e) => {
                      const value = type === "number" ? parseFloat(e.target.value) : e.target.value;
                      handleChange(field as keyof PatientVisit, value);
                    }}
                    className="mt-1"
                  />
                </div>
              ))}

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Department
                </Label>
                <Select
                  value={(form as any).department || ""}
                  onValueChange={(v) => handleChange("department", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Visit Type
                </Label>
                <Select
                  value={(form as any).visitType || ""}
                  onValueChange={(v) => handleChange("visitType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {visitTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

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
                    {visitStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Notes
              </Label>
              <Textarea
                placeholder="Visit notes..."
                value={form.notes || ""}
                onChange={(e) => handleChange("notes", e.target.value)}
                className="mt-1 resize-none"
                rows={2}
              />
            </div>
          </div>
        )}

        {!isView && (
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSubmit}>
              {mode === "add" ? "Create Visit" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function CheckInOut() {
  const [visits, setVisits] = useState<PatientVisit[]>(initialVisits);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [sortField, setSortField] = useState<keyof PatientVisit>("checkInTime");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedVisit, setSelectedVisit] = useState<PatientVisit | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = visits
    .filter((v) => {
      const q = search.toLowerCase();
      return (
        (v.patientName.toLowerCase().includes(q) ||
          v.id.toLowerCase().includes(q) ||
          v.department.toLowerCase().includes(q)) &&
        (filterStatus === "all" || v.status === filterStatus) &&
        (filterType === "all" || v.visitType === filterType)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof PatientVisit) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (v: PatientVisit) => {
    if (modalMode === "add") {
      setVisits((prev) => [v, ...prev]);
      toast.success("Visit created successfully.");
    } else {
      setVisits((prev) => prev.map((x) => (x.id === v.id ? v : x)));
      toast.success("Visit updated.");
    }
    setModalMode(null);
    setSelectedVisit(null);
  };

  const handleDelete = (v: PatientVisit) => {
    setVisits((prev) => prev.filter((x) => x.id !== v.id));
    toast.success("Visit deleted.");
  };

  const SortIcon = ({ field }: { field: keyof PatientVisit }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: visits.length,
    checkedIn: visits.filter((v) => v.status === "Checked In").length,
    inProgress: visits.filter((v) => v.status === "In Progress").length,
    checkedOut: visits.filter((v) => v.status === "Checked Out").length,
    emergency: visits.filter((v) => v.visitType === "Emergency").length,
  };

  return (
    <Layout title="Check-in/Check-out" breadcrumb={["Patient Check-in & Check-out"]}>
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
                Patient Check-in & Check-out
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Manage patient visits, insurance processing, and visit tracking
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedVisit(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New Visit
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total Visits", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Checked In", value: stats.checkedIn, color: "#3b82f6", status: "Checked In" },
            { label: "In Progress", value: stats.inProgress, color: "#f59e0b", status: "In Progress" },
            { label: "Checked Out", value: stats.checkedOut, color: "#10b981", status: "Checked Out" },
            { label: "Emergency", value: stats.emergency, color: "#ef4444", status: "all" },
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
                placeholder="Search by patient, ID, or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48 h-9">
                <SelectValue placeholder="Visit Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {visitTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {visitStatuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || filterStatus !== "all" || filterType !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterStatus("all");
                  setFilterType("all");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Visits Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">Patient</th>
                <th className="px-5 py-3 text-left">Department</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("checkInTime")} className="flex items-center gap-1">
                    Check-in <SortIcon field="checkInTime" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Check-out</th>
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Copay</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((visit) => {
                const StatusIcon = statusIcons[visit.status];
                return (
                  <tr key={visit.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{visit.patientName}</p>
                          <p className="text-xs text-muted-foreground font-mono">{visit.patientId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{visit.department}</td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{visit.checkInTime}</td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{visit.checkOutTime || "—"}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-100 text-slate-700">
                        {visit.visitType}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[visit.status])}>
                          {visit.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-foreground">
                      {visit.copay ? `$${visit.copay.toFixed(2)}` : "—"}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedVisit(visit);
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
                            setSelectedVisit(visit);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(visit)}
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
              <LogIn className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No visits found
              </p>
              <p className="text-sm text-muted-foreground">
                No visits match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <VisitModal
          visit={selectedVisit}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedVisit(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
