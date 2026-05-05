export default function StatTable({
  rows,
  labelWidth = "w-24",
  className = "",
  noBottomBorder = false,
}) {
  const wrapperBorder = noBottomBorder
    ? "border-2 border-b-0 border-[#2d2340]"
    : "border-2 border-[#2d2340]";

  return (
    <div className={`overflow-hidden ${wrapperBorder} bg-white ${className}`}>
      <table className="w-full text-sm">
        <tbody>
          {rows.map((row, idx) => {
            const isLast = idx === rows.length - 1;
            const cellBorderBottom = isLast ? "" : "border-b ";
            return (
              <tr key={row.key ?? idx}>
                <td
                  className={`${labelWidth} ${cellBorderBottom}border-r border-[#2d2340] bg-[#e9ddff] px-2 py-1 font-black`}
                >
                  {row.label}
                </td>
                <td
                  className={`${cellBorderBottom}border-[#2d2340] px-2 py-1${row.bold ? " font-bold" : ""}${row.cellClassName ? ` ${row.cellClassName}` : ""}`}
                >
                  {row.value}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
