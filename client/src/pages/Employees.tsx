// ============================================================
// EMPLOYEES — Clinical Precision Design System
// Full employee management: list, search, filter, add/edit/view
// ============================================================

import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Search,
  Plus,
  Filter,
  Download,
  Mail,
  Phone,
  Edit2,
  Trash2,
  Eye,
  ChevronUp,
  ChevronDown,
  X,
  User,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  Clock,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Separator } from "@/components/ui/separator";
import {
  employees as initialEmployees,
  Employee,
  Department,
  EmployeeRole,
  EmployeeStatus,
  departmentColors,
  employeeStatusColors,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics",
  "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];
const roles: EmployeeRole[] = [
  "Doctor", "Nurse", "Surgeon", "Radiologist", "Pharmacist",
  "Administrator", "Lab Technician", "Receptionist",
];

function StatusDot({ status }: { status: EmployeeStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium",
        employeeStatusColors[status]
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "Active" ? "bg-emerald-500" :
          status === "On Leave" ? "bg-amber-500" : "bg-slate-400"
        )}
      />
      {status}
    </span>
  );
}

// ── View/Edit Modal ──────────────────────────────────────────
function EmployeeModal({
  employee,
  mode,
  onClose,
  onSave,
}: {
  employee: Employee | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (emp: Employee) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<Employee>>(
    employee || {
      status: "Active",
      shift: "Morning",
      department: "Administration",
      role: "Administrator",
    }
  );

  const handleChange = (field: keyof Employee, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newEmployee: Employee = {
      id: employee?.id || `EMP-${String(Date.now()).slice(-3)}`,
      name: form.name!,
      role: form.role as EmployeeRole,
      department: form.department as Department,
      email: form.email!,
      phone: form.phone!,
      status: form.status as EmployeeStatus,
      joinDate: form.joinDate || new Date().toISOString().split("T")[0],
      shift: form.shift as "Morning" | "Evening" | "Night",
      salary: Number(form.salary) || 0,
      specialization: form.specialization,
      licenseNumber: form.licenseNumber,
    };
    onSave(newEmployee);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Add New Employee"
              : mode === "edit"
              ? "Edit Employee"
              : "Employee Profile"}
          </DialogTitle>
        </DialogHeader>

        {isView && employee && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
              <Avatar className="w-14 h-14">
                <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">
                  {employee.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-lg font-bold text-foreground">{employee.name}</h3>
                <p className="text-sm text-muted-foreground">{employee.role} — {employee.department}</p>
                <div className="mt-1">
                  <StatusDot status={employee.status} />
                </div>
              </div>
              <div className="ml-auto text-right">
                <p className="text-xs text-muted-foreground">Employee ID</p>
                <p className="font-mono font-semibold text-foreground">{employee.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Mail, label: "Email", value: employee.email },
                { icon: Phone, label: "Phone", value: employee.phone },
                { icon: Building2, label: "Department", value: employee.department },
                { icon: Briefcase, label: "Role", value: employee.role },
                { icon: Clock, label: "Shift", value: employee.shift },
                { icon: Calendar, label: "Join Date", value: employee.joinDate },
                { icon: DollarSign, label: "Salary", value: `$${employee.salary.toLocaleString()}` },
                { icon: Award, label: "License", value: employee.licenseNumber || "N/A" },
  { icon: Award, label: "License2", value: employee.licenseNumber || "N/A" },
    { icon: Award, label: "License3", value: employee.licenseNumber || "N/A" },
      { icon: Award, label: "License4", value: employee.licenseNumber || "N/A" },
        { icon: Award, label: "License5", value: employee.licenseNumber || "N/A" },
          { icon: Award, label: "License6", value: employee.licenseNumber || "N/A" },
            { icon: Award, label: "License7", value: employee.licenseNumber || "N/A" },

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

            {employee.specialization && (
              <div className="p-3 rounded-lg bg-accent/50">
                <p className="text-xs text-muted-foreground mb-1">Specialization</p>
                <p className="text-sm font-medium text-foreground">{employee.specialization}</p>
              </div>
            )}

                {employee.specialization && (
              <div className="p-3 rounded-lg bg-accent/50">
                <p className="text-xs text-muted-foreground mb-1">Specialization2</p>
                <p className="text-sm font-medium text-foreground">{employee.specialization}</p>
              </div>
            )}

                {employee.specialization && (
              <div className="p-3 rounded-lg bg-accent/50">
                <p className="text-xs text-muted-foreground mb-1">Specialization3</p>
                <p className="text-sm font-medium text-foreground">{employee.specialization}</p>
              </div>
            )}
          </div>
        )}

        {!isView && (
          <div className="grid grid-cols-2 gap-4">
            {[
              { field: "name", label: "Full Name *", type: "text", placeholder: "Dr. John Smith" },
              { field: "email", label: "Email *", type: "email", placeholder: "john@hospital.org" },
              { field: "phone", label: "Phone *", type: "tel", placeholder: "+1 (555) 000-0000" },
              { field: "salary", label: "Salary (USD)", type: "number", placeholder: "80000" },
              { field: "joinDate", label: "Join Date", type: "date" },
              { field: "licenseNumber", label: "License Number", type: "text", placeholder: "MD-CA-00000" },
              { field: "specialization", label: "Specialization", type: "text", placeholder: "Cardiology" },
                { field: "specialization2", label: "Specialization22", type: "text", placeholder: "Cardiology" },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {label}
                </Label>
                <Input
                  type={type}
                  placeholder={placeholder}
                  value={(form as any)[field] || ""}
                  onChange={(e) => handleChange(field as keyof Employee, e.target.value)}
                  className="mt-1"
                />
              </div>
            ))}

            {/* Selects */}
            {[
              { field: "role", label: "Role", options: roles },
              { field: "department", label: "Department", options: departments },
              { field: "shift", label: "Shift", options: ["Morning", "Evening", "Night"] },
              { field: "status", label: "Status", options: ["Active", "On Leave", "Inactive"] },
            ].map(({ field, label, options }) => (
              <div key={field}>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {label}
                </Label>
                <Select
                  value={(form as any)[field] || ""}
                  onValueChange={(v) => handleChange(field as keyof Employee, v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder={`Select ${label}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        )}

        {!isView && (
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {mode === "add" ? "Add Employee" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterRole, setFilterRole] = useState("all");
  const [sortField, setSortField] = useState<keyof Employee>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = employees
    .filter((e) => {
      const q = search.toLowerCase();
      return (
        (e.name.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q)) &&
        (filterDept === "all" || e.department === filterDept) &&
        (filterStatus === "all" || e.status === filterStatus) &&
        (filterRole === "all" || e.role === filterRole)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof Employee) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (emp: Employee) => {
    if (modalMode === "add") {
      setEmployees((prev) => [emp, ...prev]);
      toast.success(`Employee ${emp.name} added successfully.`);
    } else {
      setEmployees((prev) => prev.map((e) => (e.id === emp.id ? emp : e)));
      toast.success(`Employee ${emp.name} updated successfully.`);
    }
    setModalMode(null);
    setSelectedEmployee(null);
  };

  const handleDelete = (emp: Employee) => {
    setEmployees((prev) => prev.filter((e) => e.id !== emp.id));
    toast.success(`Employee ${emp.name} removed.`);
  };

  const SortIcon = ({ field }: { field: keyof Employee }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  return (
    <Layout title="Employees" breadcrumb={["Employees"]}>
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Employee Management</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {filtered.length} of {employees.length} employees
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
                setSelectedEmployee(null);
                setModalMode("add");
              }}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add Employee
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="clinical-card p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID, or email..."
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
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {roles.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-36 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="On Leave">On Leave</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            {(search || filterDept !== "all" || filterStatus !== "all" || filterRole !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-muted-foreground"
                onClick={() => {
                  setSearch("");
                  setFilterDept("all");
                  setFilterStatus("all");
                  setFilterRole("all");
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
                    { label: "Employee", field: "name" as keyof Employee },
                    { label: "Department", field: "department" as keyof Employee },
                    { label: "Role", field: "role" as keyof Employee },
                    { label: "Shift", field: "shift" as keyof Employee },
                    { label: "Status", field: "status" as keyof Employee },
                    { label: "Join Date", field: "joinDate" as keyof Employee },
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
                {filtered.map((emp) => (
                  <tr key={emp.id} className="transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 shrink-0">
                          <AvatarFallback className="text-xs font-bold bg-primary/10 text-primary">
                            {emp.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{emp.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{emp.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full font-medium",
                          departmentColors[emp.department]
                        )}
                      >
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{emp.role}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{emp.shift}</td>
                    <td className="px-4 py-3">
                      <StatusDot status={emp.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground font-mono">
                      {emp.joinDate}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setSelectedEmployee(emp);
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
                            setSelectedEmployee(emp);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(emp)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground text-sm">
                      No employees found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalMode && (
        <EmployeeModal
          employee={selectedEmployee}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedEmployee(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
