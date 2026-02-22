interface SalaryTableProps {
  data: (string | number)[][];
}

export default function SalaryTable({ data }: SalaryTableProps) {
  if (!data || data.length === 0) return null;

  const headers = data[0];
  const rows = data.slice(1);

  return (
    <table className="w-full border">
      <thead className="bg-primary text-white">
        <tr>
          {headers.map((h) => (
            <th key={h} className="p-2">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-t">
            {row.map((cell, j) => (
              <td key={j} className="p-2">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}