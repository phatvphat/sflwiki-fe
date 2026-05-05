export default function DataTable({
  headers,
  minWidth = 500,
  wrapperClassName = "mt-3 overflow-x-auto",
  children,
}) {
  return (
    <div className={wrapperClassName}>
      <table
        className="w-full border-2 border-[#0f223d] bg-white text-sm"
        style={{ minWidth }}
      >
        <thead className="bg-[#c9e3ff]">
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="border border-[#0f223d] px-3 py-2 text-left"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Td({ children, bold = false, className = "" }) {
  const finalCls = `border border-[#0f223d] px-3 py-2${bold ? " font-bold" : ""}${
    className ? ` ${className}` : ""
  }`;
  return <td className={finalCls}>{children}</td>;
}
