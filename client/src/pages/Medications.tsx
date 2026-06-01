// ============================================================
// MEDICATION MANAGEMENT — Clinical Precision Design System
// Prescription tracking: prescribe, dispense, administer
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
  Pill,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  Droplet,
  AlertCircle,
  Syringe,
  Package,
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
  medications as initialMeds,
  Medication,
  MedicationStatus,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const medicationStatuses: MedicationStatus[] = [
  "Prescribed",
  "Dispensed",
  "Administered",
  "Completed",
  "Discontinued",
];

const routes = ["Oral", "IV", "IM", "Topical", "Inhalation", "Rectal"];

const statusColors: Record<MedicationStatus, string> = {
  Prescribed: "bg-blue-100 text-blue-700",
  Dispensed: "bg-amber-100 text-amber-700",
  Administered: "bg-emerald-100 text-emerald-700",
  Completed: "bg-slate-100 text-slate-700",
  Discontinued: "bg-red-100 text-red-700",
};

const statusIcons: Record<MedicationStatus, React.ComponentType<{ className?: string }>> = {
  Prescribed: Clock,
  Dispensed: Package,
  Administered: Syringe,
  Completed: CheckCircle2,
  Discontinued: AlertTriangle,
};

// ── Medication Modal ─────────────────────────────────────────
function MedicationModal({
  medication,
  mode,
  onClose,
  onSave,
}: {
  medication: Medication | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (m: Medication) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<Medication>>(
    medication || {
      status: "Prescribed",
      route: "Oral",
    }
  );

  const handleChange = (field: keyof Medication, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.drugName || !form.dosage || !form.prescribedBy) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newMed: Medication = {
      id: medication?.id || `MED-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      drugName: form.drugName!,
      dosage: form.dosage!,
      frequency: form.frequency || "Once daily",
      route: form.route as "Oral" | "IV" | "IM" | "Topical" | "Inhalation" | "Rectal",
      prescribedBy: form.prescribedBy!,
      prescribedDate: form.prescribedDate || new Date().toISOString().split("T")[0],
      startDate: form.startDate || new Date().toISOString().split("T")[0],
      endDate: form.endDate,
      status: form.status as MedicationStatus,
      indication: form.indication || "",
      sideEffects: form.sideEffects,
      dispensedBy: form.dispensedBy,
      dispensedDate: form.dispensedDate,
      notes: form.notes,
    };
    onSave(newMed);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Prescribe Medication"
              : mode === "edit"
              ? "Edit Prescription"
              : "Medication Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && medication && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{medication.drugName}</h3>
                  <p className="text-sm text-muted-foreground">
                    ID: <span className="font-mono font-semibold text-foreground">{medication.id}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[medication.status]
                    )}
                  >
                    {medication.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Alert if contraindicated */}
            {medication.notes?.toLowerCase().includes("contraindicated") && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-200">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-700 mb-1">⚠️ Contraindication Alert</p>
                  <p className="text-sm text-red-600">{medication.notes}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Pill, label: "Drug Name", value: medication.drugName },
                { icon: Droplet, label: "Dosage", value: medication.dosage },
                { icon: Clock, label: "Frequency", value: medication.frequency },
                { icon: Syringe, label: "Route", value: medication.route },
                { icon: User, label: "Prescribed By", value: medication.prescribedBy },
                { icon: Calendar, label: "Prescribed Date", value: medication.prescribedDate },
                { icon: Calendar, label: "Start Date", value: medication.startDate },
                { icon: Calendar, label: "End Date", value: medication.endDate || "Ongoing" },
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

            {/* Patient & Indication */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  Patient
                </p>
                <p className="text-sm font-medium text-foreground">{medication.patientName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  Indication
                </p>
                <p className="text-sm font-medium text-foreground">{medication.indication}</p>
              </div>
            </div>

            {/* Side Effects */}
            {medication.sideEffects && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <AlertCircle className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Potential Side Effects
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {medication.sideEffects}
                </p>
              </div>
            )}

            {/* Dispensing Info */}
            {medication.dispensedBy && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <p className="text-xs font-semibold text-emerald-700 mb-2">✓ Dispensed</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-emerald-600">Dispensed By</p>
                    <p className="font-mono text-foreground">{medication.dispensedBy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-600">Dispensed Date</p>
                    <p className="font-mono text-foreground">{medication.dispensedDate}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Notes */}
            {medication.notes && !medication.notes.toLowerCase().includes("contraindicated") && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Clinical Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  {medication.notes}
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
                { field: "drugName", label: "Drug Name *", type: "text", placeholder: "Aspirin" },
                { field: "dosage", label: "Dosage *", type: "text", placeholder: "500 mg" },
                { field: "frequency", label: "Frequency", type: "text", placeholder: "Once daily" },
                { field: "prescribedBy", label: "Prescribed By *", type: "text", placeholder: "Dr. Smith" },
                { field: "prescribedDate", label: "Prescribed Date", type: "date" },
                { field: "startDate", label: "Start Date", type: "date" },
                { field: "endDate", label: "End Date", type: "date" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => handleChange(field as keyof Medication, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}

              {[
                { field: "route", label: "Route", options: routes },
                { field: "status", label: "Status", options: medicationStatuses },
              ].map(({ field, label, options }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Select
                    value={(form as any)[field] || ""}
                    onValueChange={(v) => handleChange(field as keyof Medication, v)}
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
                Indication *
              </Label>
              <Input
                placeholder="Medical indication for this medication..."
                value={form.indication || ""}
                onChange={(e) => handleChange("indication", e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Potential Side Effects
              </Label>
              <Textarea
                placeholder="List potential side effects and adverse reactions..."
                value={form.sideEffects || ""}
                onChange={(e) => handleChange("sideEffects", e.target.value)}
                className="mt-1 resize-none"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Dispensed By
                </Label>
                <Input
                  placeholder="Pharmacist name..."
                  value={form.dispensedBy || ""}
                  onChange={(e) => handleChange("dispensedBy", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Dispensed Date
                </Label>
                <Input
                  type="date"
                  value={form.dispensedDate || ""}
                  onChange={(e) => handleChange("dispensedDate", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Clinical Notes
              </Label>
              <Textarea
                placeholder="Additional clinical notes, warnings, or special instructions..."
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
              {mode === "add" ? "Prescribe" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function Medications() {
  const [medications, setMedications] = useState<Medication[]>(initialMeds);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterRoute, setFilterRoute] = useState("all");
  const [sortField, setSortField] = useState<keyof Medication>("prescribedDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = medications
    .filter((m) => {
      const q = search.toLowerCase();
      return (
        (m.patientName.toLowerCase().includes(q) ||
          m.drugName.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q)) &&
        (filterStatus === "all" || m.status === filterStatus) &&
        (filterRoute === "all" || m.route === filterRoute)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof Medication) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (m: Medication) => {
    if (modalMode === "add") {
      setMedications((prev) => [m, ...prev]);
      toast.success("Medication prescribed successfully.");
    } else {
      setMedications((prev) => prev.map((x) => (x.id === m.id ? m : x)));
      toast.success("Medication updated.");
    }
    setModalMode(null);
    setSelectedMed(null);
  };

  const handleDelete = (m: Medication) => {
    setMedications((prev) => prev.filter((x) => x.id !== m.id));
    toast.success("Medication removed.");
  };

  const SortIcon = ({ field }: { field: keyof Medication }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: medications.length,
    prescribed: medications.filter((m) => m.status === "Prescribed").length,
    administered: medications.filter((m) => m.status === "Administered").length,
    completed: medications.filter((m) => m.status === "Completed").length,
  };

  return (
    <Layout title="Medications" breadcrumb={["Medication Management"]}>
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
              backgroundImage: `url("https://d2xsxph8kpxj0f.cloudfront.net/310519663662224399/nKdzqQJiTQXiQhujwHMEMV/hospital-staff-banner-4Ht7MZx3p9Kq8nRvWxYzAb.jpg")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold mb-1" style={{ color: "oklch(0.95 0.01 240)" }}>
                Medication Management
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Prescription tracking, dispensing, and administration management
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedMed(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Prescribe
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Prescriptions", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Prescribed", value: stats.prescribed, color: "#0ea5e9", status: "Prescribed" },
            { label: "Administered", value: stats.administered, color: "#10b981", status: "Administered" },
            { label: "Completed", value: stats.completed, color: "#94a3b8", status: "Completed" },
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
                placeholder="Search by patient, drug name, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterRoute} onValueChange={setFilterRoute}>
              <SelectTrigger className="w-52 h-9">
                <SelectValue placeholder="Route" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Routes</SelectItem>
                {routes.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {medicationStatuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || filterStatus !== "all" || filterRoute !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterStatus("all");
                  setFilterRoute("all");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Medications Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("drugName")} className="flex items-center gap-1">
                    Drug <SortIcon field="drugName" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("patientName")} className="flex items-center gap-1">
                    Patient <SortIcon field="patientName" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Dosage</th>
                <th className="px-5 py-3 text-left">Route</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("prescribedDate")} className="flex items-center gap-1">
                    Prescribed <SortIcon field="prescribedDate" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((med) => {
                const StatusIcon = statusIcons[med.status];
                return (
                  <tr key={med.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Pill className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{med.drugName}</p>
                          <p className="text-xs text-muted-foreground font-mono">{med.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-foreground">{med.patientName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{med.patientId}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-mono text-sm text-foreground">{med.dosage}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-100 text-slate-700">
                        {med.route}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                      {med.prescribedDate}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[med.status])}>
                          {med.status}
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
                            setSelectedMed(med);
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
                            setSelectedMed(med);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(med)}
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
              <Pill className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No medications found
              </p>
              <p className="text-sm text-muted-foreground">
                No prescriptions match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <MedicationModal
          medication={selectedMed}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedMed(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
