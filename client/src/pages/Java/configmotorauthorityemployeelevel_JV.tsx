// ============================================================
// ACCOUNTING / FINANCIAL MANAGEMENT — Clinical Precision Design System
// Revenue, expenses, financial records, ledger management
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
    DollarSign,
    TrendingUp,
    TrendingDown,
    CheckCircle2,
    Clock,
    AlertTriangle,
    BarChart3,
    Calendar,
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
    accountingRecords as initialRecords,
    AccountingRecord,
    TransactionType,
    AccountingStatus,
    Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const transactionTypes: TransactionType[] = ["Revenue", "Expense", "Salary", "Supplies", "Utilities", "Equipment", "Other"];
const accountingStatuses: AccountingStatus[] = ["Pending", "Approved", "Processed", "Archived"];
const departments: Department[] = [
    "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics", "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];

const typeColors: Record<TransactionType, string> = {
    Revenue: "bg-emerald-100 text-emerald-700",
    Expense: "bg-red-100 text-red-700",
    Salary: "bg-blue-100 text-blue-700",
    Supplies: "bg-amber-100 text-amber-700",
    Utilities: "bg-purple-100 text-purple-700",
    Equipment: "bg-cyan-100 text-cyan-700",
    Other: "bg-slate-100 text-slate-700",
};

const statusColors: Record<AccountingStatus, string> = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-blue-100 text-blue-700",
    Processed: "bg-emerald-100 text-emerald-700",
    Archived: "bg-slate-100 text-slate-700",
};

const statusIcons: Record<AccountingStatus, React.ComponentType<{ className?: string }>> = {
    Pending: Clock,
    Approved: CheckCircle2,
    Processed: CheckCircle2,
    Archived: CheckCircle2,
};

// ── Accounting Modal ─────────────────────────────────────────
function AccountingModal({
    record,
    mode,
    onClose,
    onSave,
}: {
    record: AccountingRecord | null;
    mode: "view" | "edit" | "add";
    onClose: () => void;
    onSave: (r: AccountingRecord) => void;
}) {
    const isView = mode === "view";
    const [form, setForm] = useState<Partial<AccountingRecord>>(
        record || {
            type: "Expense",
            status: "Pending",
        }
    );

    const handleChange = (field: keyof AccountingRecord, value: string | number) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        if (!form.date || !form.type || !form.category || !form.description || !form.amount) {
            toast.error("Please fill in all required fields.");
            return;
        }
        const newRecord: AccountingRecord = {
            id: record?.id || `ACC-${String(Date.now()).slice(-3)}`,
            date: form.date!,
            type: form.type as TransactionType,
            category: form.category!,
            description: form.description!,
            amount: form.amount as number,
            department: form.department as Department,
            payee: form.payee,
            payer: form.payer,
            invoiceNumber: form.invoiceNumber,
            status: form.status as AccountingStatus,
            approvedBy: form.approvedBy,
            approvalDate: form.approvalDate,
            notes: form.notes,
        };
        onSave(newRecord);
    };

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-primary" />
                        {mode === "add"
                            ? "Create Accounting Record"
                            : mode === "edit"
                                ? "Edit Accounting Record"
                                : "Record Details"}
                    </DialogTitle>
                </DialogHeader>

                {isView && record && (
                    <div className="space-y-5">
                        {/* Header */}
                        <div className="p-4 rounded-lg bg-muted/50 space-y-3">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-base font-bold text-foreground mb-1">{record.description}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        ID: <span className="font-mono font-semibold text-foreground">{record.id}</span>
                                    </p>
                                </div>
                                <div className="flex flex-col items-end gap-1.5">
                                    <span
                                        className={cn(
                                            "text-xs px-2.5 py-1 rounded-full font-medium",
                                            typeColors[record.type]
                                        )}
                                    >
                                        {record.type}
                                    </span>
                                    <span
                                        className={cn(
                                            "text-xs px-2.5 py-1 rounded-full font-medium",
                                            statusColors[record.status]
                                        )}
                                    >
                                        {record.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Amount */}
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                            <p className="text-xs text-blue-600 mb-1">Transaction Amount</p>
                            <p className="text-3xl font-bold text-blue-700 font-mono">${record.amount.toFixed(2)}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Calendar, label: "Date", value: record.date },
                                { icon: BarChart3, label: "Category", value: record.category },
                                { icon: TrendingUp, label: "Department", value: record.department || "N/A" },
                                { icon: DollarSign, label: "Invoice #", value: record.invoiceNumber || "N/A" },
                                { icon: TrendingDown, label: "Payee", value: record.payee || "N/A" },
                                { icon: TrendingUp, label: "Payer", value: record.payer || "N/A" },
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

                        {/* Approval Info */}
                        {record.approvedBy && (
                            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                                <p className="text-xs font-semibold text-emerald-700 mb-2">✓ Approval Info</p>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div>
                                        <p className="text-xs text-emerald-600">Approved By</p>
                                        <p className="font-mono text-foreground">{record.approvedBy}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-emerald-600">Approval Date</p>
                                        <p className="font-mono text-foreground">{record.approvalDate}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notes */}
                        {record.notes && (
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Notes
                                </p>
                                <p className="text-sm text-foreground leading-relaxed bg-blue-50 border border-blue-200 p-3 rounded-lg">
                                    {record.notes}
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {!isView && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { field: "date", label: "Date *", type: "date" },
                                { field: "category", label: "Category *", type: "text", placeholder: "e.g., Patient Billing, Payroll" },
                                { field: "description", label: "Description *", type: "text", placeholder: "Transaction description" },
                                { field: "amount", label: "Amount *", type: "number", placeholder: "0.00", step: "0.01" },
                                { field: "invoiceNumber", label: "Invoice Number", type: "text", placeholder: "INV-2026-05-001" },
                                { field: "payee", label: "Payee", type: "text", placeholder: "Recipient name" },
                                { field: "payer", label: "Payer", type: "text", placeholder: "Payer name" },
                                { field: "approvedBy", label: "Approved By", type: "text", placeholder: "Approver name" },
                                { field: "approvalDate", label: "Approval Date", type: "date" },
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
                                            handleChange(field as keyof AccountingRecord, value);
                                        }}
                                        className="mt-1"
                                    />
                                </div>
                            ))}

                            <div>
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                    Transaction Type
                                </Label>
                                <Select
                                    value={(form as any).type || ""}
                                    onValueChange={(v) => handleChange("type", v)}
                                >
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Select Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {transactionTypes.map((t) => (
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
                                        {accountingStatuses.map((s) => (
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
export default function configmotorauthorityemployeelevel_JV() {
    const [records, setRecords] = useState<AccountingRecord[]>(initialRecords);
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");
    const [sortField, setSortField] = useState<keyof AccountingRecord>("date");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
    const [selectedRecord, setSelectedRecord] = useState<AccountingRecord | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

    const filtered = records
        .filter((r) => {
            const q = search.toLowerCase();
            return (
                (r.description.toLowerCase().includes(q) ||
                    r.category.toLowerCase().includes(q) ||
                    r.id.toLowerCase().includes(q)) &&
                (filterType === "all" || r.type === filterType) &&
                (filterStatus === "all" || r.status === filterStatus)
            );
        })
        .sort((a, b) => {
            const av = String(a[sortField] || "");
            const bv = String(b[sortField] || "");
            return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
        });

    const toggleSort = (field: keyof AccountingRecord) => {
        if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else { setSortField(field); setSortDir("asc"); }
    };

    const handleSave = (r: AccountingRecord) => {
        if (modalMode === "add") {
            setRecords((prev) => [r, ...prev]);
            toast.success("Record created successfully.");
        } else {
            setRecords((prev) => prev.map((x) => (x.id === r.id ? r : x)));
            toast.success("Record updated.");
        }
        setModalMode(null);
        setSelectedRecord(null);
    };

    const handleDelete = (r: AccountingRecord) => {
        setRecords((prev) => prev.filter((x) => x.id !== r.id));
        toast.success("Record deleted.");
    };

    const SortIcon = ({ field }: { field: keyof AccountingRecord }) =>
        sortField === field ? (
            sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
        ) : (
            <ChevronUp className="w-3 h-3 opacity-20" />
        );

    // Summary stats
    const stats = {
        totalRecords: records.length,
        revenue: records.filter((r) => r.type === "Revenue").reduce((sum, r) => sum + r.amount, 0),
        expenses: records.filter((r) => r.type !== "Revenue").reduce((sum, r) => sum + r.amount, 0),
        pending: records.filter((r) => r.status === "Pending").length,
        processed: records.filter((r) => r.status === "Processed").length,
    };

    const netIncome = stats.revenue - stats.expenses;

    return (
        <Layout title="Accounting" breadcrumb={["Accounting & Financial Management"]}>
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
                                Accounting & Financial Management
                            </h1>
                            <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                                Revenue tracking, expense management, financial records, and ledger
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
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {[
                        { label: "Total Records", value: stats.totalRecords, color: "#3b82f6", status: "all" },
                        { label: "Revenue", value: `$${(stats.revenue / 1000).toFixed(0)}K`, color: "#10b981", status: "Revenue" },
                        { label: "Expenses", value: `$${(stats.expenses / 1000).toFixed(0)}K`, color: "#ef4444", status: "Expense" },
                        { label: "Net Income", value: `$${(netIncome / 1000).toFixed(0)}K`, color: netIncome >= 0 ? "#8b5cf6" : "#ef4444", status: "all" },
                        { label: "Processed", value: stats.processed, color: "#06b6d4", status: "Processed" },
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
                                placeholder="Search by description, category, or ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9 h-9"
                            />
                        </div>
                        <Select value={filterType} onValueChange={setFilterType}>
                            <SelectTrigger className="w-48 h-9">
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Types</SelectItem>
                                {transactionTypes.map((t) => (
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
                                {accountingStatuses.map((s) => (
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
                                    <button onClick={() => toggleSort("date")} className="flex items-center gap-1">
                                        Date <SortIcon field="date" />
                                    </button>
                                </th>
                                <th className="px-5 py-3 text-left">Description</th>
                                <th className="px-5 py-3 text-left">Type</th>
                                <th className="px-5 py-3 text-left">Category</th>
                                <th className="px-5 py-3 text-right">Amount</th>
                                <th className="px-5 py-3 text-left">Status</th>
                                <th className="px-5 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filtered.map((record) => {
                                const StatusIcon = statusIcons[record.status];
                                const isRevenue = record.type === "Revenue";
                                return (
                                    <tr key={record.id} className="hover:bg-muted/40 transition-colors">
                                        <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{record.date}</td>
                                        <td className="px-5 py-3">
                                            <p className="text-sm text-foreground truncate">{record.description}</p>
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className={cn("text-xs px-2 py-1 rounded-full font-medium", typeColors[record.type])}>
                                                {record.type}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3 text-sm text-foreground">{record.category}</td>
                                        <td className="px-5 py-3 text-right font-mono font-semibold" style={{ color: isRevenue ? "#10b981" : "#ef4444" }}>
                                            {isRevenue ? "+" : "-"}${record.amount.toFixed(2)}
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <StatusIcon className="w-3.5 h-3.5" />
                                                <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[record.status])}>
                                                    {record.status}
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
                            <DollarSign className="w-12 h-12 text-slate-300 mb-3" />
                            <p className="text-base font-semibold text-foreground mb-1">
                                No records found
                            </p>
                            <p className="text-sm text-muted-foreground">
                                No records match your search criteria.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {modalMode && (
                <AccountingModal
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
