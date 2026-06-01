// ============================================================
// TREATMENT ROOMS MANAGEMENT — Clinical Precision Design System
// Room inventory, occupancy, bed management, maintenance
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
  DoorOpen,
  Users,
  Bed,
  Calendar,
  AlertCircle,
  Wrench,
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
  treatmentRooms as initialRooms,
  TreatmentRoom,
  RoomStatus,
  RoomType,
  Department,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const roomStatuses: RoomStatus[] = ["Available", "Occupied", "Maintenance", "Cleaning", "Reserved"];
const roomTypes: RoomType[] = ["ICU", "General Ward", "Private", "Semi-Private", "Isolation", "Pediatric", "Maternity", "Recovery"];
const departments: Department[] = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency", "Orthopedics", "Oncology", "Radiology", "Surgery", "ICU", "Administration",
];

const statusColors: Record<RoomStatus, string> = {
  Available: "bg-emerald-100 text-emerald-700",
  Occupied: "bg-amber-100 text-amber-700",
  Maintenance: "bg-red-100 text-red-700",
  Cleaning: "bg-blue-100 text-blue-700",
  Reserved: "bg-purple-100 text-purple-700",
};

const statusIcons: Record<RoomStatus, React.ComponentType<{ className?: string }>> = {
  Available: DoorOpen,
  Occupied: Users,
  Maintenance: Wrench,
  Cleaning: Zap,
  Reserved: Calendar,
};

// ── Room Modal ───────────────────────────────────────────────
function RoomModal({
  room,
  mode,
  onClose,
  onSave,
}: {
  room: TreatmentRoom | null;
  mode: "view" | "edit" | "add";
  onClose: () => void;
  onSave: (r: TreatmentRoom) => void;
}) {
  const isView = mode === "view";
  const [form, setForm] = useState<Partial<TreatmentRoom>>(
    room || {
      status: "Available",
      roomType: "General Ward",
      totalBeds: 1,
      occupiedBeds: 0,
      amenities: [],
    }
  );

  const [amenityInput, setAmenityInput] = useState("");

  const handleChange = (field: keyof TreatmentRoom, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addAmenity = () => {
    if (amenityInput.trim()) {
      setForm((prev) => ({
        ...prev,
        amenities: [...(prev.amenities || []), amenityInput],
      }));
      setAmenityInput("");
    }
  };

  const removeAmenity = (index: number) => {
    setForm((prev) => ({
      ...prev,
      amenities: (prev.amenities || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = () => {
    if (!form.roomNumber || !form.roomType || !form.totalBeds || !form.dailyRate) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const newRoom: TreatmentRoom = {
      id: room?.id || `ROOM-${String(Date.now()).slice(-3)}`,
      roomNumber: form.roomNumber!,
      roomType: form.roomType as RoomType,
      department: form.department as Department,
      totalBeds: form.totalBeds as number,
      occupiedBeds: form.occupiedBeds || 0,
      status: form.status as RoomStatus,
      dailyRate: form.dailyRate as number,
      amenities: form.amenities || [],
      currentPatients: form.currentPatients,
      lastCleaned: form.lastCleaned,
      nextMaintenance: form.nextMaintenance,
      notes: form.notes,
    };
    onSave(newRoom);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="w-screen h-screen max-w-none  overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DoorOpen className="w-4 h-4 text-primary" />
            {mode === "add"
              ? "Create Treatment Room"
              : mode === "edit"
                ? "Edit Treatment Room"
                : "Room Details"}
          </DialogTitle>
        </DialogHeader>

        {isView && room && (
          <div className="space-y-5">
            {/* Header */}
            <div className="p-4 rounded-lg bg-muted/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{room.roomNumber} ddfdf</h3>
                  <p className="text-sm text-muted-foreground">
                    ID: <span className="font-mono font-semibold text-foreground">{room.id} dfdfddfdfdf</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      statusColors[room.status]
                    )}
                  >
                    {room.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Occupancy */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-xs text-blue-600 mb-1">Total Beds</p>
                <p className="text-2xl font-bold text-blue-700 font-mono">{room.totalBeds}</p>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                <p className="text-xs text-amber-600 mb-1">Occupied</p>
                <p className="text-2xl font-bold text-amber-700 font-mono">{room.occupiedBeds}</p>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <p className="text-xs text-emerald-600 mb-1">Available</p>
                <p className="text-2xl font-bold text-emerald-700 font-mono">{room.totalBeds - room.occupiedBeds}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 " >
              {[
                { icon: Bed, label: "Room Type", value: room.roomType },
                { icon: Zap, label: "Department", value: room.department },
                { icon: TrendingUp, label: "Daily Rate", value: `$${room.dailyRate.toFixed(2)}` },
                { icon: Calendar, label: "Last Cleaned", value: room.lastCleaned || "N/A" },
                { icon: Wrench, label: "Next Maintenance", value: room.nextMaintenance || "N/A" },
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

            {/* Amenities */}
            {room.amenities && room.amenities.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Current Patients */}
            {room.currentPatients && room.currentPatients.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Current Patients
                </p>
                <div className="flex flex-wrap gap-2">
                  {room.currentPatients.map((patient, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 font-mono">
                      {patient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {room.notes && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {room.notes}
                </p>
              </div>
            )}
          </div>
        )}

        {!isView && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {[
                { field: "roomNumber", label: "Room Number *", type: "text", placeholder: "ICU-101" },
                { field: "totalBeds", label: "Total Beds *", type: "number", placeholder: "2" },
                { field: "occupiedBeds", label: "Occupied Beds", type: "number", placeholder: "0" },
                { field: "dailyRate", label: "Daily Rate *", type: "number", placeholder: "2000", step: "0.01" },
                { field: "lastCleaned", label: "Last Cleaned", type: "date" },
                { field: "nextMaintenance", label: "Next Maintenance", type: "date" },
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
                      handleChange(field as keyof TreatmentRoom, value);
                    }}
                    className="mt-1"
                  />
                </div>
              ))}

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Room Type
                </Label>
                <Select
                  value={(form as any).roomType || ""}
                  onValueChange={(v) => handleChange("roomType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((t) => (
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

            </div>

            <div className="grid grid-cols-5 gap-3">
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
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
                    {roomStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

            </div>
            {/* Amenities */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Amenities
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  placeholder="Add amenity (e.g., WiFi, TV)..."
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addAmenity()}
                />
                <Button variant="outline" size="sm" onClick={addAmenity}>
                  Add
                </Button>
              </div>
              {(form.amenities || []).length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {(form.amenities || []).map((amenity, i) => (
                    <div key={i} className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full text-sm">
                      <span>{amenity}</span>
                      <button
                        onClick={() => removeAmenity(i)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Notes
              </Label>
              <Textarea
                placeholder="Room notes, special instructions..."
                value={form.notes || ""}
                onChange={(e) => handleChange("notes", e.target.value)}
                className="mt-1 resize-none"
                rows={2}
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Notes
              </Label>
              <Textarea
                placeholder="Room notes, special instructions..."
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
              {mode === "add" ? "Create Room" : "Save Changes"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ────────────────────────────────────────────────
export default function TreatmentRooms() {
  const [rooms, setRooms] = useState<TreatmentRoom[]>(initialRooms);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [sortField, setSortField] = useState<keyof TreatmentRoom>("roomNumber");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selectedRoom, setSelectedRoom] = useState<TreatmentRoom | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | "add" | null>(null);

  const filtered = rooms
    .filter((r) => {
      const q = search.toLowerCase();
      return (
        (r.roomNumber.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.department.toLowerCase().includes(q)) &&
        (filterStatus === "all" || r.status === filterStatus) &&
        (filterType === "all" || r.roomType === filterType)
      );
    })
    .sort((a, b) => {
      const av = String(a[sortField] || "");
      const bv = String(b[sortField] || "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (field: keyof TreatmentRoom) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleSave = (r: TreatmentRoom) => {
    if (modalMode === "add") {
      setRooms((prev) => [r, ...prev]);
      toast.success("Room created successfully.");
    } else {
      setRooms((prev) => prev.map((x) => (x.id === r.id ? r : x)));
      toast.success("Room updated.");
    }
    setModalMode(null);
    setSelectedRoom(null);
  };

  const handleDelete = (r: TreatmentRoom) => {
    setRooms((prev) => prev.filter((x) => x.id !== r.id));
    toast.success("Room deleted.");
  };

  const SortIcon = ({ field }: { field: keyof TreatmentRoom }) =>
    sortField === field ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
    ) : (
      <ChevronUp className="w-3 h-3 opacity-20" />
    );

  // Summary stats
  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "Available").length,
    occupied: rooms.filter((r) => r.status === "Occupied").length,
    totalBeds: rooms.reduce((sum, r) => sum + r.totalBeds, 0),
    occupiedBeds: rooms.reduce((sum, r) => sum + r.occupiedBeds, 0),
  };

  return (
    <Layout title="Treatment Rooms" breadcrumb={["Treatment Rooms Management"]}>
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
                Treatment Rooms Management
              </h1>
              <p style={{ color: "oklch(0.65 0.04 240)" }} className="text-sm">
                Room inventory, bed occupancy, maintenance scheduling
              </p>
            </div>
            <Button
              onClick={() => {
                setSelectedRoom(null);
                setModalMode("add");
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New Room
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total Rooms", value: stats.total, color: "#3b82f6", status: "all" },
            { label: "Available", value: stats.available, color: "#10b981", status: "Available" },
            { label: "Occupied", value: stats.occupied, color: "#f59e0b", status: "Occupied" },
            { label: "Total Beds", value: stats.totalBeds, color: "#8b5cf6", status: "all" },
            { label: "Occupied Beds", value: stats.occupiedBeds, color: "#ef4444", status: "all" },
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
                placeholder="Search by room number, ID, or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48 h-9">
                <SelectValue placeholder="Room Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {roomTypes.map((t) => (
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
                {roomStatuses.map((s) => (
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

        {/* Rooms Table */}
        <div className="clinical-card overflow-hidden">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="px-5 py-3 text-left">
                  <button onClick={() => toggleSort("roomNumber")} className="flex items-center gap-1">
                    Room <SortIcon field="roomNumber" />
                  </button>
                </th>
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-left">Department</th>
                <th className="px-5 py-3 text-center">Beds</th>
                <th className="px-5 py-3 text-right">Rate</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((room) => {
                const StatusIcon = statusIcons[room.status];
                const occupancyPercent = Math.round((room.occupiedBeds / room.totalBeds) * 100);
                return (
                  <tr key={room.id} className="hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <DoorOpen className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{room.roomNumber}</p>
                          <p className="text-xs text-muted-foreground font-mono">{room.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-100 text-slate-700">
                        {room.roomType}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-foreground">{room.department}</td>
                    <td className="px-5 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span className="font-mono font-semibold text-foreground">{room.occupiedBeds}/{room.totalBeds}</span>
                        <span className="text-xs text-muted-foreground">({occupancyPercent}%)</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-foreground">
                      ${room.dailyRate.toFixed(0)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", statusColors[room.status])}>
                          {room.status}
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
                            setSelectedRoom(room);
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
                            setSelectedRoom(room);
                            setModalMode("edit");
                          }}
                        >
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(room)}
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
              <DoorOpen className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-foreground mb-1">
                No rooms found
              </p>
              <p className="text-sm text-muted-foreground">
                No rooms match your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <RoomModal
          room={selectedRoom}
          mode={modalMode}
          onClose={() => {
            setModalMode(null);
            setSelectedRoom(null);
          }}
          onSave={handleSave}
        />
      )}
    </Layout>
  );
}
