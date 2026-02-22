import type { LoanData } from "../hooks/useSheetsData";

interface LoanTableProps {
  data: LoanData[];
}

export default function LoanTable({ data }: LoanTableProps) {
  if (!data || data.length === 0) return null;

  const headers = Object.keys(data[0]);

  return (
    <table className="w-full border">
      <thead className="bg-primary text-white">
        <tr>
          {headers.map(h => (
            <th key={h} className="p-2">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border-t">
            {headers.map((header, j) => (
              <td key={j} className="p-2">{row[header]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}