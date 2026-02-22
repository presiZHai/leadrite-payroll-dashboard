import { useEffect, useState } from "react";
import axios from "axios";

type LoanRow = string[];

export default function Loans() {
  const [data, setData] = useState<LoanRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/loan")
      .then(res => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load loans");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-6">Loading loans...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  if (data.length === 0) {
    return <p className="p-6">No loan records found.</p>;
  }

  const headers = data[0];
  const rows = data.slice(1);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Loans
      </h2>

      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full border-collapse">
          <thead className="bg-primary text-white">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="p-2 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                {row.map((cell, j) => (
                  <td key={j} className="p-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}