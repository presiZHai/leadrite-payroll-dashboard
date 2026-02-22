import { useEffect, useState } from "react";
import axios from "axios";

export default function OtherDeductions() {
  const [data, setData] = useState<string[][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/other-deductions")
      .then(res => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="p-6">Loading other deductions...</p>;
  }

  const headers = data[0];
  const rows = data.slice(1);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Other Deductions Register
      </h2>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              {headers.map(h => (
                <th key={h} className="p-3 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className="border-b last:border-none hover:bg-gray-50"
              >
                {row.map((cell, j) => (
                  <td key={j} className="p-3">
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
