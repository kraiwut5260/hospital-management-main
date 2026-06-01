// ============================================================
// PATIENTS — Clinical Precision Design System
// Full patient management: list, search, filter, add/edit/view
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
  User,
  Phone,
  Calendar,
  Droplets,
  Stethoscope,
  Building2,
  AlertCircle,
  FileText,
  UserCheck,
  ShieldAlert,
  Bed,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { Badge } from "@/components/ui/badge";
import {
  patients as initialPatients,
  Patient,
  PatientStatus,
  BloodType,
  Department,
  statusColors,
  departmentColors,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics",
  "Oncology", "Radiology", "Surgery", "ICU", "Administration", "Krawiut",
];
const bloodTypes: BloodType[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const statuses: PatientStatus[] = ["Admitted", "Outpatient", "Discharged", "Critical", "Under Observation"];

function StatusBadge({ status }: { status: PatientStatus }) {
  const dotColor: Record<PatientStatus, string> = {
    Admitted: "bg-blue-500",
    Outpatient: "bg-emerald-500",
    Discharged: "bg-slate-400",
    Critical: "bg-red-500",
    "Under Observation": "bg-amber-500",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium",
        statusColors[status]
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          dotColor[status],
          status === "Critical" && "animate-pulse"
        )}
      />
      {status}
    </span>
  );
}

// ── Patient Modal ────────────────────────────────────────────
function PatientModal({
  patient,
  mode,
  onClose,
  onSave,
}: {
  patient: Patient | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (p: Patient) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<Patient>>(
    patient || {
      status: "Outpatient",
      gender: "Male",
      bloodType: "O+",
      department: "Emergency",
      allergies: [],
    }
  );
  const [allergyInput, setAllergyInput] = useState("");

  const handleChange = (field: keyof Patient, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addAllergy = () => {
    if (allergyInput.trim()) {
      handleChange("allergies", [...(form.allergies || []), allergyInput.trim()]);
      setAllergyInput("");
    }
  };

  const removeAllergy = (idx: number) => {
    handleChange("allergies", (form.allergies || []).filter((_, i) => i !== idx));
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.diagnosis) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newPatient: Patient = {
      id: patient?.id || `PAT-${String(Date.now()).slice(-3)}`,
      name: form.name!,
      age: Number(form.age) || 0,
      gender: form.gender as "Male" | "Female" | "Other",
      bloodType: form.bloodType as BloodType,
      status: form.status as PatientStatus,
      department: form.department as Department,
      admitDate: form.admitDate || new Date().toISOString().split("T")[0],
      dischargeDate: form.dischargeDate,
      doctor: form.doctor || "Unassigned",
      diagnosis: form.diagnosis!,
      room: form.room || "TBD",
      phone: form.phone!,
      emergencyContact: form.emergencyContact || "",
      insurance: form.insurance || "None",
      allergies: form.allergies || [],
      notes: form.notes,
    };
    onSave(newPatient);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            {mode === "add" ? "Admit New Patient" : mode === "edit" ? "Edit Patient Record" : "Patient Record"}
          </DialogTitle>
        </DialogHeader>

        {isView && patient && (
          <div className="space-y-5">
            {/* Patient Header */}
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <Avatar className="w-14 h-14">
                <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">
                  {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">{patient.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {patient.age} yrs • {patient.gender} • Blood Type:{" "}
                  <span className="font-mono font-semibold text-foreground">{patient.bloodType}</span>
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <StatusBadge status={patient.status} />
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium",
                      departmentColors[patient.department]
                    )}
                  >
                    {patient.department}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Patient ID</p>
                <p className="font-mono font-semibold text-foreground">{patient.id}</p>
                <p className="text-xs text-muted-foreground mt-1">Room</p>
                <p className="font-mono font-semibold text-foreground">{patient.room}</p>
              </div>
            </div>

            {/* Critical Alert */}
            {patient.status === "Critical" && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <p className="text-sm text-red-700 font-medium">
                  Critical condition — Requires immediate medical attention
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Stethoscope, label: "Diagnosis", value: patient.diagnosis },
                { icon: UserCheck, label: "Attending Doctor", value: patient.doctor },
                { icon: Calendar, label: "Admit Date", value: patient.admitDate },
                { icon: Calendar, label: "Discharge Date", value: patient.dischargeDate || "N/A" },
                { icon: Phone, label: "Phone", value: patient.phone },
                { icon: Phone, label: "Emergency Contact", value: patient.emergencyContact },
                { icon: ShieldAlert, label: "Insurance", value: patient.insurance },
                { icon: Bed, label: "Room", value: patient.room },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-primary/8 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Allergies */}
            {patient.allergies.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Known Allergies
                </p>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.map((a) => (
                    <span
                      key={a}
                      className="text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-medium"
                    >
                      ⚠ {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {patient.notes && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-1.5 mb-1">
                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                  <p className="text-xs font-semibold text-amber-700">Clinical Notes</p>
                </div>
                <p className="text-sm text-amber-800">{patient.notes}</p>
              </div>
            )}
          </div>
        )}

        {!isView && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { field: "name", label: "Full Name *", type: "text", placeholder: "John Smith" },
                { field: "age", label: "Age", type: "number", placeholder: "45" },
                { field: "phone", label: "Phone *", type: "tel", placeholder: "+1 (555) 000-0000" },
                { field: "emergencyContact", label: "Emergency Contact", type: "text", placeholder: "Name — Phone" },
                { field: "doctor", label: "Attending Doctor", type: "text", placeholder: "Dr. Smith" },
                { field: "room", label: "Room", type: "text", placeholder: "CCU-101" },
                { field: "admitDate", label: "Admit Date", type: "date" },
                { field: "dischargeDate", label: "Discharge Date", type: "date" },
                { field: "insurance", label: "Insurance", type: "text", placeholder: "BlueCross" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => handleChange(field as keyof Patient, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}

              {[
                { field: "gender", label: "Gender", options: ["Male", "Female", "Other"] },
                { field: "bloodType", label: "Blood Type", options: bloodTypes },
                { field: "department", label: "Department", options: departments },
                { field: "status", label: "Status", options: statuses },
              ].map(({ field, label, options }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Select
                    value={(form as any)[field] || ""}
                    onValueChange={(v) => handleChange(field as keyof Patient, v)}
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

            {/* Diagnosis */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Diagnosis *
              </Label>
              <Input
                placeholder="Primary diagnosis"
                value={form.diagnosis || ""}
                onChange={(e) => handleChange("diagnosis", e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Allergies */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Allergies
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  placeholder="Add allergy..."
                  value={allergyInput}
                  onChange={(e) => setAllergyInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addAllergy()}
                />
                <Button variant="outline" size="sm" onClick={addAllergy}>
                  Add
                </Button>
              </div>
              {(form.allergies || []).length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {(form.allergies || []).map((a, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-medium"
                    >
                      {a}
                      <button onClick={() => removeAllergy(i)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Clinical Notes
              </Label>
              <Textarea
                placeholder="Additional notes..."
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
              {mode === "add" ? "Admit Patient" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortField, setSortField] = useState<keyof Patient>("admitDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = patients
    .filter((p) => {
      const q = search.toLowerCase();
      return (
        (p.name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.diagnosis.toLowerCase().includes(q)) &&
        (filterDept === "all" || p.department === filterDept) &&
        (filterStatus === "all" || p.status === filterStatus)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof Patient) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (p: Patient) => {
    if (modalMode === "add") {
      setPatients((prev) => [p, ...prev]);
      toast.success(`Patient ${p.name} admitted successfully.`);
    } else {
      setPatients((prev) => prev.map((x) => (x.id === p.id ? p : x)));
      toast.success(`Patient ${p.name} record updated.`);
    }
    setModalMode(null);
    setSelectedPatient(null);
  };

  const handleDelete = (p: Patient) => {
    setPatients((prev) => prev.filter((x) => x.id !== p.id));
    toast.success(`Patient ${p.name} record removed.`);
  };

  const SortIcon = ({ field }: { field: keyof Patient }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: patients.length,
    critical: patients.filter((p) => p.status === "Critical").length,
    admitted: patients.filter((p) => p.status === "Admitted").length,
    outpatient: patients.filter((p) => p.status === "Outpatient").length,
  };

  return (
    <Layout title="Patients" breadcrumb={["Patients"]}>
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Patient Management</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {filtered.length} of {patients.length} patients
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.info("Export — Feature coming soon")}
            >
              <Download className="w-4 h-4 mr-1.5" />
              Export
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setSelectedPatient(null);
                setModalMode("add");
              }}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Admit Patient
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total", value: stats.total, color: "#3b82f6", filter: "all" },
            { label: "Admitted", value: stats.admitted, color: "#0ea5e9", filter: "Admitted" },
            { label: "Critical", value: stats.critical, color: "#ef4444", filter: "Critical" },
            { label: "Outpatient", value: stats.outpatient, color: "#10b981", filter: "Outpatient" },
          ].map(({ label, value, color, filter }) => (
            <button
              key={label}
              className={cn(
                "clinical-card p-3 text-left transition-all duration-150 hover:shadow-md",
                filterStatus === filter && "ring-2 ring-primary"
              )}
              onClick={() => setFilterStatus(filter)}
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
                placeholder="Search by name, ID, or diagnosis..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-44 h-9">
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
              <SelectTrigger className="w-44 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || filterDept !== "all" || filterStatus !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterDept("all");
                  setFilterStatus("all");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="clinical-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full data-table">
              <thead>
                <tr>
                  {[
                    { label: "Patient", field: "name" as keyof Patient },
                    { label: "Age / Gender", field: null },
                    { label: "Department", field: "department" as keyof Patient },
                    { label: "Diagnosis", field: "diagnosis" as keyof Patient },
                    { label: "Doctor", field: "doctor" as keyof Patient },
                    { label: "Room", field: "room" as keyof Patient },
                    { label: "Status", field: "status" as keyof Patient },
                    { label: "Admit Date", field: "admitDate" as keyof Patient },
                    { label: "Actions", field: null },
                  ].map(({ label, field }) => (
                    <th
                      key={label}
                      className={cn(
                        "px-4 py-3 text-left",
                        field && "cursor-pointer hover:bg-muted/80 transition-colors select-none"
                      )}
                      onClick={() => field && toggleSort(field)}
                    >
                      <div className="flex items-center gap-1">
                        {label}
                        {field && <SortIcon field={field} />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((patient) => (
                  <tr key={patient.id} className="transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 shrink-0">
                          <AvatarFallback
                            className={cn(
                              "text-xs font-bold",
                              patient.status === "Critical"
                                ? "bg-red-100 text-red-700"
                                : "bg-primary/10 text-primary"
                            )}
                          >
                            {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{patient.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{patient.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {patient.age} / {patient.gender[0]}
                      <span className="ml-1.5 font-mono font-semibold text-foreground text-xs">
                        {patient.bloodType}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full font-medium",
                          departmentColors[patient.department]
                        )}
                      >
                        {patient.department}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground max-w-48">
                      <p className="truncate">{patient.diagnosis}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{patient.doctor}</td>
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{patient.room}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={patient.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground font-mono">
                      {patient.admitDate}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedPatient(patient);
                            setModalMode("view");
                          }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedPatient(patient);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(patient)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-muted-foreground text-sm">
                      No patients found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalMode && (
        <PatientModal
          patient={selectedPatient}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedPatient(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
