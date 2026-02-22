import { useEffect, useState } from "react";
import { api } from "../services/api";

type Props = {
  title: string;
  endpoint: string;
};

export default function Branch({ title, endpoint }: Props) {
  const [data, setData] = useState<string[][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/sheets/${endpoint}`).then(res => {
      setData(res.data.data);
      setLoading(false);
    });
  }, [endpoint]);

  if (loading) return <p className="p-6">Loading...</p>;

  const headers = data[0];
  const rows = data.slice(1);

return (
  <div className="max-w-7xl mx-auto p-6">
    <h2 className="text-2xl font-semibold mb-6 text-gray-800">
      {title}
    </h2>

    <div className="overflow-x-auto bg-white rounded-xl shadow-md">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-primary text-white">
          <tr>
            {headers.map(h => (
              <th key={h} className="p-3 text-left font-semibold">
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
                <td key={j} className="p-3 text-gray-700">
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