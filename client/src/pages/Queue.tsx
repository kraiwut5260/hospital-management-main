// ============================================================
// PATIENT QUEUE MANAGEMENT — Clinical Precision Design System
// Queue tracking, patient calling, wait time management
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
  Users,
  AlertCircle,
  CheckCircle2,
  Clock,
  Zap,
  TrendingUp,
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
  queueEntries as initialQueue,
  QueueEntry,
  QueueStatus,
  Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const queueStatuses: QueueStatus[] = ["Waiting", "Called", "In Service", "Completed", "Cancelled"];
const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics", "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];
const priorities = ["Normal", "Urgent", "VIP"];

const statusColors: Record<QueueStatus, string> = {
  Waiting: "bg-blue-100 text-blue-700",
  Called: "bg-amber-100 text-amber-700",
  "In Service": "bg-purple-100 text-purple-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const priorityColors: Record<string, string> = {
  Normal: "bg-slate-100 text-slate-700",
  Urgent: "bg-red-100 text-red-700",
  VIP: "bg-yellow-100 text-yellow-700",
};

const statusIcons: Record<QueueStatus, React.ComponentType<{ className?: string }>> = {
  Waiting: Clock,
  Called: Zap,
  "In Service": TrendingUp,
  Completed: CheckCircle2,
  Cancelled: AlertCircle,
};

// ── Queue Modal ──────────────────────────────────────────────
function QueueModal({
  entry,
  mode,
  onClose,
  onSave,
}: {
  entry: QueueEntry | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (e: QueueEntry) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<QueueEntry>>(
    entry || {
      status: "Waiting",
      priority: "Normal",
    }
  );

  const handleChange = (field: keyof QueueEntry, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.queueNumber || !form.patientName || !form.department || !form.arrivalTime) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newEntry: QueueEntry = {
      id: entry?.id || `Q-${String(Date.now()).slice(-3)}`,
      queueNumber: form.queueNumber!,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      department: form.department as Department,
      appointmentId: form.appointmentId,
      status: form.status as QueueStatus,
      arrivalTime: form.arrivalTime!,
      calledTime: form.calledTime,
      completedTime: form.completedTime,
      waitingTime: form.waitingTime,
      priority: form.priority as any,
      notes: form.notes,
    };
    onSave(newEntry);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Add to Queue"
              : mode === "edit"
              ? "Edit Queue Entry"
              : "Queue Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && entry && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{entry.queueNumber}</h3>
                  <p className="text-sm text-muted-foreground">
                    {entry.patientName}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[entry.status]
                    )}
                  >
                    {entry.status}
                  </span>
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      priorityColors[entry.priority]
                    )}
                  >
                    {entry.priority}
                  </span>
                </div>
              </div>
            </div>

            {/* Queue Info */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock, label: "Arrival Time", value: entry.arrivalTime },
                { icon: Zap, label: "Called Time", value: entry.calledTime || "Not called" },
                { icon: CheckCircle2, label: "Completed Time", value: entry.completedTime || "In progress" },
                { icon: TrendingUp, label: "Waiting Time", value: entry.waitingTime ? `${entry.waitingTime} min` : "N/A" },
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

            {/* Notes */}
            {entry.notes && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  {entry.notes}
                </p>
              </div>
            )}
          </div>
        )}

        {!isView && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { field: "queueNumber", label: "Queue Number *", type: "text", placeholder: "A001" },
                { field: "patientId", label: "Patient ID", type: "text", placeholder: "PAT-001" },
                { field: "patientName", label: "Patient Name *", type: "text", placeholder: "John Smith" },
                { field: "appointmentId", label: "Appointment ID", type: "text", placeholder: "APT-001" },
                { field: "arrivalTime", label: "Arrival Time *", type: "datetime-local" },
                { field: "calledTime", label: "Called Time", type: "datetime-local" },
                { field: "completedTime", label: "Completed Time", type: "datetime-local" },
                { field: "waitingTime", label: "Waiting Time (min)", type: "number", placeholder: "15" },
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
                      handleChange(field as keyof QueueEntry, value);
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
                    {queueStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Priority
                </Label>
                <Select
                  value={(form as any).priority || ""}
                  onValueChange={(v) => handleChange("priority", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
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
                placeholder="Queue notes..."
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
              {mode === "add" ? "Add to Queue" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function Queue() {
  const [queue, setQueue] = useState<QueueEntry[]>(initialQueue);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [sortField, setSortField] = useState<keyof QueueEntry>("arrivalTime");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selectedEntry, setSelectedEntry] = useState<QueueEntry | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = queue
    .filter((q) => {
      const text = search.toLowerCase();
      return (
        (q.patientName.toLowerCase().includes(text) ||
          q.queueNumber.toLowerCase().includes(text) ||
          q.id.toLowerCase().includes(text)) &&
        (filterStatus === "all" || q.status === filterStatus) &&
        (filterDept === "all" || q.department === filterDept)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof QueueEntry) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (e: QueueEntry) => {
    if (modalMode === "add") {
      setQueue((prev) => [e, ...prev]);
      toast.success("Queue entry added.");
    } else {
      setQueue((prev) => prev.map((x) => (x.id === e.id ? e : x)));
      toast.success("Queue entry updated.");
    }
    setModalMode(null);
    setSelectedEntry(null);
  };

  const handleDelete = (e: QueueEntry) => {
    setQueue((prev) => prev.filter((x) => x.id !== e.id));
    toast.success("Queue entry deleted.");
  };

  const SortIcon = ({ field }: { field: keyof QueueEntry }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: queue.length,
    waiting: queue.filter((q) => q.status === "Waiting").length,
    called: queue.filter((q) => q.status === "Called").length,
    inService: queue.filter((q) => q.status === "In Service").length,
    urgent: queue.filter((q) => q.priority === "Urgent").length,
  };

  return (
    <Layout title="Queue Management" breadcrumb={["Patient Queue Management"]}>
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
                Patient Queue Management
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Track patient queue, manage wait times, and prioritize urgent cases
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedEntry(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add to Queue
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total in Queue", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Waiting", value: stats.waiting, color: "#3b82f6", status: "Waiting" },
            { label: "Called", value: stats.called, color: "#f59e0b", status: "Called" },
            { label: "In Service", value: stats.inService, color: "#8b5cf6", status: "In Service" },
            { label: "Urgent", value: stats.urgent, color: "#ef4444", status: "all" },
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
                placeholder="Search by queue number, patient, or ID..."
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
                {queueStatuses.map((s) => (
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

        {/* Queue Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">Queue #</th>
                <th className="px-5 py-3 text-left">Patient</th>
                <th className="px-5 py-3 text-left">Department</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("arrivalTime")} className="flex items-center gap-1">
                    Arrival <SortIcon field="arrivalTime" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Priority</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((entry) => {
                const StatusIcon = statusIcons[entry.status];
                return (
                  <tr key={entry.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-bold text-lg text-primary">{entry.queueNumber}</p>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-foreground">{entry.patientName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{entry.patientId}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{entry.department}</td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{entry.arrivalTime}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[entry.status])}>
                          {entry.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={cn("text-xs px-2 py-1 rounded-full font-medium", priorityColors[entry.priority])}>
                        {entry.priority}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedEntry(entry);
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
                            setSelectedEntry(entry);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(entry)}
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
              <Users className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No queue entries found
              </p>
              <p className="text-sm text-muted-foreground">
                No entries match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <QueueModal
          entry={selectedEntry}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedEntry(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
