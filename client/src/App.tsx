// ============================================================
// APP — Hospital Management System
// Clinical Precision Design System
// Routes: Dashboard, Employees, Patients, Rights, Records, Meds, Plans
// ============================================================

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Patients from "./pages/Patients";
import PatientRights from "./pages/PatientRights";
import MedicalRecords from "./pages/MedicalRecords";
import MedicalRecords2 from "./pages/MedicalRecords2";
import Medications from "./pages/Medications";
import TreatmentPlans from "./pages/TreatmentPlans";
import TreatmentRooms from "./pages/TreatmentRooms";
import Accounting from "./pages/Accounting";
import Appointments from "./pages/Appointments";
import Queue from "./pages/Queue";
import CheckInOut from "./pages/CheckInOut";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/employees" component={Employees} />
      <Route path="/patients" component={Patients} />
      <Route path="/rights" component={PatientRights} />
      <Route path="/records" component={MedicalRecords} />
      <Route path="/records2" component={MedicalRecords2} />
      <Route path="/medications" component={Medications} />
      <Route path="/treatment-plans" component={TreatmentPlans} />
      <Route path="/rooms" component={TreatmentRooms} />
      <Route path="/accounting" component={Accounting} />
      <Route path="/appointments" component={Appointments} />
      <Route path="/queue" component={Queue} />
      <Route path="/queue" component={Queue} />
      <Route path="/checkin" component={CheckInOut} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster position="top-right" richColors />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
