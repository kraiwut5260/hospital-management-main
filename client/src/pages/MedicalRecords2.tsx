// ============================================================
// MEDICAL RECORDS & REPORTS — Clinical Precision Design System
// Record management: Lab results, imaging, vital signs, reports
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
  FileText,
  Microscope,
  ImageIcon,
  Activity,
  Stethoscope,
  FileCheck,
  Beaker,
  Calendar,
  User,
  Building2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Printer,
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
  medicalRecords as initialRecords,
  MedicalRecord,
  RecordType,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const recordTypes: RecordType[] = [
  "Lab Result",
  "Imaging",
  "Vital Signs",
  "Consultation",
  "Discharge Summary",
  "Pathology",
];

const recordStatuses = ["Draft", "Completed", "Reviewed"];

const recordTypeIcons: Record<RecordType, React.ComponentType<{ className?: string }>> = {
  "Lab Result": Beaker,
  "Imaging": ImageIcon,
  "Vital Signs": Activity,
  "Consultation": Stethoscope,
  "Discharge Summary": FileCheck,
  "Pathology": Microscope,
};

const recordTypeColors: Record<RecordType, string> = {
  "Lab Result": "#3b82f6",
  "Imaging": "#8b5cf6",
  "Vital Signs": "#ef4444",
  "Consultation": "#10b981",
  "Discharge Summary": "#f59e0b",
  "Pathology": "#06b6d4",
};

const statusColors: Record<string, string> = {
  Draft: "bg-slate-100 text-slate-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Reviewed: "bg-blue-100 text-blue-700",
};

// ── Record Modal ─────────────────────────────────────────────
function RecordModal({
  record,
  mode,
  onClose,
  onSave,
}: {
  record: MedicalRecord | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (r: MedicalRecord) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<MedicalRecord>>(
    record || {
      status: "Draft",
      recordType: "Lab Result",
    }
  );

  const handleChange = (field: keyof MedicalRecord, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.title || !form.description || !form.createdBy) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newRecord: MedicalRecord = {
      id: record?.id || `REC-${String(Date.now()).slice(-3)}`,
      patientId: form.patientId || `PAT-${String(Date.now()).slice(-3)}`,
      patientName: form.patientName!,
      recordType: form.recordType as RecordType,
      title: form.title!,
      description: form.description!,
      createdBy: form.createdBy!,
      createdDate: form.createdDate || new Date().toISOString().split("T")[0],
      department: form.department || "Cardiology",
      findings: form.findings,
      recommendations: form.recommendations,
      status: form.status as "Draft" | "Completed" | "Reviewed",
    };
    onSave(newRecord);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Create Medical Record"
              : mode === "edit"
                ? "Edit Medical Record"
                : "Record Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && record && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {(() => {
                      const Icon = recordTypeIcons[record.recordType];
                      return <Icon className="w-5 h-5 text-primary" />;
                    })()}
                    <h3 className="text-base font-bold text-foreground">{record.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Record ID: <span className="font-mono font-semibold text-foreground">{record.id}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[record.status]
                    )}
                  >
                    {record.status}
                  </span>
                  <span
                    className="text-xs px-2.5 py-1 rounded-full font-medium text-white"
                    style={{ background: recordTypeColors[record.recordType] }}
                  >
                    {record.recordType}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: User, label: "Patient", value: record.patientName },
                { icon: FileText, label: "Patient ID", value: record.patientId },
                { icon: User, label: "Created By", value: record.createdBy },
                { icon: Building2, label: "Department", value: record.department },
                { icon: Calendar, label: "Date", value: record.createdDate },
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
                {record.description}
              </p>
            </div>

            {/* Findings */}
            {record.findings && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Microscope className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Findings
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  {record.findings}
                </p>
              </div>
            )}

            {/* Recommendations */}
            {record.recommendations && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <AlertCircle className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Recommendations
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {record.recommendations}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" className="flex-1">
                <Printer className="w-4 h-4 mr-1.5" />
                Print Record
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-1.5" />
                Export PDF
              </Button>
            </div>
          </div>
        )}

        {!isView && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { field: "patientName", label: "Patient Name *", type: "text", placeholder: "John Smith" },
                { field: "patientId", label: "Patient ID", type: "text", placeholder: "PAT-001" },
                { field: "createdBy", label: "Created By *", type: "text", placeholder: "Dr. Smith" },
                { field: "createdDate", label: "Date", type: "date" },
              ].map(({ field, label, type, placeholder }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={(form as any)[field] || ""}
                    onChange={(e) => handleChange(field as keyof MedicalRecord, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}

              {[
                { field: "recordType", label: "Record Type", options: recordTypes },
                { field: "status", label: "Status", options: recordStatuses },
              ].map(({ field, label, options }) => (
                <div key={field}>
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {label}
                  </Label>
                  <Select
                    value={(form as any)[field] || ""}
                    onValueChange={(v) => handleChange(field as keyof MedicalRecord, v)}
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
                Title *
              </Label>
              <Input
                placeholder="Record title..."
                value={form.title || ""}
                onChange={(e) => handleChange("title", e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Description *
              </Label>
              <Textarea
                placeholder="Detailed description of the record..."
                value={form.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                className="mt-1 resize-none"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Findings
              </Label>
              <Textarea
                placeholder="Clinical findings and observations..."
                value={form.findings || ""}
                onChange={(e) => handleChange("findings", e.target.value)}
                className="mt-1 resize-none"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Recommendations
              </Label>
              <Textarea
                placeholder="Clinical recommendations and next steps..."
                value={form.recommendations || ""}
                onChange={(e) => handleChange("recommendations", e.target.value)}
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
              {mode === "add" ? "Create Record" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function MedicalRecords2() {
  const [records, setRecords] = useState<MedicalRecord[]>(initialRecords);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortField, setSortField] = useState<keyof MedicalRecord>("createdDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = records
    .filter((r) => {
      const q = search.toLowerCase();
      return (
        (r.patientName.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q)) &&
        (filterType === "all" || r.recordType === filterType) &&
        (filterStatus === "all" || r.status === filterStatus)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof MedicalRecord) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (r: MedicalRecord) => {
    if (modalMode === "add") {
      setRecords((prev) => [r, ...prev]);
      toast.success("Medical record created successfully.");
    } else {
      setRecords((prev) => prev.map((x) => (x.id === r.id ? r : x)));
      toast.success("Medical record updated.");
    }
    setModalMode(null);
    setSelectedRecord(null);
  };

  const handleDelete = (r: MedicalRecord) => {
    setRecords((prev) => prev.filter((x) => x.id !== r.id));
    toast.success("Medical record deleted.");
  };

  const SortIcon = ({ field }: { field: keyof MedicalRecord }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: records.length,
    reviewed: records.filter((r) => r.status === "Reviewed").length,
    completed: records.filter((r) => r.status === "Completed").length,
    draft: records.filter((r) => r.status === "Draft").length,
  };

  return (
    <Layout title="Medical Records" breadcrumb={["Medical Records & Reports"]}>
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
                Medical Records & Reports
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Centralized patient medical documentation and clinical reports
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedRecord(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New Record
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Records", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Reviewed", value: stats.reviewed, color: "#10b981", status: "Reviewed" },
            { label: "Completed", value: stats.completed, color: "#0ea5e9", status: "Completed" },
            { label: "Draft", value: stats.draft, color: "#f59e0b", status: "Draft" },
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
                placeholder="Search by patient, ID, or title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-52 h-9">
                <SelectValue placeholder="Record Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {recordTypes.map((t) => (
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
                {recordStatuses.map((s) => (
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

        {/* Records Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("title")} className="flex items-center gap-1">
                    Record <SortIcon field="title" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("patientName")} className="flex items-center gap-1">
                    Patient <SortIcon field="patientName" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("createdDate")} className="flex items-center gap-1">
                    Date <SortIcon field="createdDate" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Created By</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((record) => {
                const Icon = recordTypeIcons[record.recordType];
                return (
                  <tr key={record.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span style={{ color: recordTypeColors[record.recordType] }}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="font-medium text-foreground">{record.title}</p>
                          <p className="text-xs text-muted-foreground font-mono">{record.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-foreground">{record.patientName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{record.patientId}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs px-2 py-1 rounded-full font-medium text-white"
                        style={{ background: recordTypeColors[record.recordType] }}
                      >
                        {record.recordType}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                      {record.createdDate}
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{record.createdBy}</td>
                    <td className="px-5 py-3">
                      <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[record.status])}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedRecord(record);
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
                            setSelectedRecord(record);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(record)}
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
              <FileText className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No records found
              </p>
              <p className="text-sm text-muted-foreground">
                No medical records match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <RecordModal
          record={selectedRecord}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedRecord(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
