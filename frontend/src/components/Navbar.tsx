import { NavLink } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Ofatedo", path: "/ofatedo" },
  { name: "Ilesha", path: "/ilesha" },
  { name: "Ring Road", path: "/ringRoad" },
  { name: "Warehouse", path: "/warehouse" },
  { name: "Loan", path: "/loan" },
  { name: "Other Deductions", path: "/other-deductions" }
];

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <h1 className="text-2xl font-extrabold text-center text-primary tracking-wide">
          SuperLeadrite Payroll Dashboard
        </h1>

        <nav className="mt-4 flex justify-center gap-6">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}