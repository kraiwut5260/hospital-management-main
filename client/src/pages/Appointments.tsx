// ============================================================
// DOCTOR APPOINTMENT SCHEDULING — Clinical Precision Design System
// Appointment booking, scheduling, status tracking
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
  Calendar,
  Clock,
  User,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  XCircle,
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
  appointments as initialAppointments,
  Appointment,
  AppointmentStatus,
  AppointmentType,
  Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const appointmentStatuses: AppointmentStatus[] = ["Scheduled", "Confirmed", "In Progress", "Completed", "Cancelled", "No Show"];
const appointmentTypes: AppointmentType[] = ["Consultation", "Follow-up", "Surgery", "Checkup", "Emergency"];
const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics", "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];

const statusColors: Record<AppointmentStatus, string> = {
  Scheduled: "bg-blue-100 text-blue-700",
  Confirmed: "bg-emerald-100 text-emerald-700",
  "In Progress": "bg-amber-100 text-amber-700",
  Completed: "bg-slate-100 text-slate-700",
  Cancelled: "bg-red-100 text-red-700",
  "No Show": "bg-orange-100 text-orange-700",
};

const statusIcons: Record<AppointmentStatus, React.ComponentType<{ className?: string }>> = {
  Scheduled: Calendar,
  Confirmed: CheckCircle2,
  "In Progress": Clock,
  Completed: CheckCircle2,
  Cancelled: XCircle,
  "No Show": AlertCircle,
};

// ── Appointment Modal ────────────────────────────────────────
function AppointmentModal({
  appointment,
  mode,
  onClose,
  onSave,
}: {
  appointment: Appointment | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (a: Appointment) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<Appointment>>(
    appointment || {
      status: "Scheduled",
      type: "Consultation",
      duration: 30,
    }
  );

  const handleChange = (field: keyof Appointment, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.doctorName || !form.appointmentDate || !form.appointmentTime) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newAppointment: Appointment = {
      id: appointment?.id || `APT-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      doctorId: form.doctorId || `EMP-${String(Date.now()).slice(-3)}`,
      doctorName: form.doctorName!,
      department: form.department as Department,
      appointmentDate: form.appointmentDate!,
      appointmentTime: form.appointmentTime!,
      duration: form.duration || 30,
      type: form.type as AppointmentType,
      status: form.status as AppointmentStatus,
      reason: form.reason!,
      notes: form.notes,
      roomNumber: form.roomNumber,
      createdDate: form.createdDate || new Date().toISOString().split("T")[0],
    };
    onSave(newAppointment);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Create Appointment"
              : mode === "edit"
                ? "Edit Appointment"
                : "Appointment Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && appointment && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{appointment.patientName}</h3>
                  <p className="text-sm text-muted-foreground">
                    ID: <span className="font-mono font-semibold text-foreground">{appointment.id}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[appointment.status]
                    )}
                  >
                    {appointment.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: "Date", value: appointment.appointmentDate },
                { icon: Clock, label: "Time", value: appointment.appointmentTime },
                { icon: User, label: "Patient", value: appointment.patientName },
                { icon: Stethoscope, label: "Doctor", value: appointment.doctorName },
                { icon: Stethoscope, label: "Department", value: appointment.department },
                { icon: Clock, label: "Duration", value: `${appointment.duration} min` },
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

            {/* Reason */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Reason for Visit
              </p>
              <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                {appointment.reason}
              </p>
            </div>

            {/* Notes */}
            {appointment.notes && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {appointment.notes}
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
                { field: "doctorName", label: "Doctor Name *", type: "text", placeholder: "Dr. Sarah Johnson" },
                { field: "doctorId", label: "Doctor ID", type: "text", placeholder: "EMP-001" },
                { field: "appointmentDate", label: "Appointment Date *", type: "date" },
                { field: "appointmentTime", label: "Appointment Time *", type: "time" },
                { field: "duration", label: "Duration (minutes)", type: "number", placeholder: "30" },
                { field: "roomNumber", label: "Room Number", type: "text", placeholder: "CARD-201" },
                { field: "reason", label: "Reason for Visit *", type: "text", placeholder: "Consultation reason" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => {
                      const value = type === "number" ? parseFloat(e.target.value) : e.target.value;
                      handleChange(field as keyof Appointment, value);
                    }}
                    className="mt-1"
                  />
                </div>
              ))}

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Appointment Type
                </Label>
                <Select
                  value={(form as any).type || ""}
                  onValueChange={(v) => handleChange("type", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointmentTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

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
                    {appointmentStatuses.map((s) => (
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
                placeholder="Additional notes..."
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
              {mode === "add" ? "Create Appointment" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [sortField, setSortField] = useState<keyof Appointment>("appointmentDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = appointments
    .filter((a) => {
      const q = search.toLowerCase();
      return (
        (a.patientName.toLowerCase().includes(q) ||
          a.doctorName.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q)) &&
        (filterStatus === "all" || a.status === filterStatus) &&
        (filterDept === "all" || a.department === filterDept)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof Appointment) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (a: Appointment) => {
    if (modalMode === "add") {
      setAppointments((prev) => [a, ...prev]);
      toast.success("Appointment created successfully.");
    } else {
      setAppointments((prev) => prev.map((x) => (x.id === a.id ? a : x)));
      toast.success("Appointment updated.");
    }
    setModalMode(null);
    setSelectedAppointment(null);
  };

  const handleDelete = (a: Appointment) => {
    setAppointments((prev) => prev.filter((x) => x.id !== a.id));
    toast.success("Appointment deleted.");
  };

  const SortIcon = ({ field }: { field: keyof Appointment }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: appointments.length,
    scheduled: appointments.filter((a) => a.status === "Scheduled").length,
    confirmed: appointments.filter((a) => a.status === "Confirmed").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
  };

  return (
    <Layout title="Appointments" breadcrumb={["Doctor Appointment Scheduling"]}>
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
                Doctor Appointment Scheduling
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Book, manage, and track patient appointments with doctors
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedAppointment(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New Appointment
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Appointments", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Scheduled", value: stats.scheduled, color: "#3b82f6", status: "Scheduled" },
            { label: "Confirmed", value: stats.confirmed, color: "#10b981", status: "Confirmed" },
            { label: "Completed", value: stats.completed, color: "#8b5cf6", status: "Completed" },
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
                placeholder="Search by patient, doctor, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-48 h-9">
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
                {appointmentStatuses.map((s) => (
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

        {/* Appointments Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("patientName")} className="flex items-center gap-1">
                    Patient <SortIcon field="patientName" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Doctor</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("appointmentDate")} className="flex items-center gap-1">
                    Date <SortIcon field="appointmentDate" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Time</th>
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((appointment) => {
                const StatusIcon = statusIcons[appointment.status];
                return (
                  <tr key={appointment.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{appointment.patientName}</p>
                          <p className="text-xs text-muted-foreground font-mono">{appointment.patientId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{appointment.doctorName}</td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{appointment.appointmentDate}</td>
                    <td className="px-5 py-3 font-mono text-sm font-semibold text-foreground">{appointment.appointmentTime}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-100 text-slate-700">
                        {appointment.type}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[appointment.status])}>
                          {appointment.status}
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
                            setSelectedAppointment(appointment);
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
                            setSelectedAppointment(appointment);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(appointment)}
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
              <Calendar className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No appointments found
              </p>
              <p className="text-sm text-muted-foreground">
                No appointments match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <AppointmentModal
          appointment={selectedAppointment}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedAppointment(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
