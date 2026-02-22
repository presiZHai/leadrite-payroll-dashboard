import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Branch from "./pages/Branch";
import Loans from "./pages/Loan";
import OtherDeductions from "./pages/OtherDeductions";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <Routes>
        {/* HOME MUST BE EXPLICIT */}
        <Route path="/" element={<Home />} />

        <Route
          path="/ofatedo"
          element={<Branch title="Ofatedo Branch Payroll" endpoint="ofatedo" />}
        />

        <Route
          path="/warehouse"
          element={<Branch title="Warehouse Payroll" endpoint="warehouse" />}
        />

        <Route
          path="/ilesha"
          element={
            <Branch
              title="Ilesha Branch Payroll"
              endpoint="ilesha"
            />
          }
        />

        <Route
          path="/ringRoad"
          element={
            <Branch 
              title="Ring Road Branch Payroll" 
              endpoint="ringRoad" 
            />}
         />

        <Route path="/loan" element={<Loans />} />

        <Route path="/other-deductions" element={<OtherDeductions />} />

        {/* OPTIONAL: 404 */}
        <Route
          path="*"
          element={
            <div className="p-6 text-gray-600">
              Page not found
            </div>
          }
        />
      </Routes>
    </div>
  );
}