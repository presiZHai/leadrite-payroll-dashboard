import bg from "../assets/background.png";

export default function Home() {
  return (
    <div
      className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-10 max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome
        </h2>
        <p className="text-gray-700 leading-relaxed">
          This dashboard provides centralized access to monthly payroll records
          across all SuperLeadrite branches. Use the navigation above to view,
          update, and manage staff salary information and loan records.
        </p>
      </div>
    </div>
  );
}