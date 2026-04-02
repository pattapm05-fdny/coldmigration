const statusColors: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-700",
  Submitted: "bg-blue-100 text-blue-700",
  "Under Review": "bg-purple-100 text-purple-700",
  Approved: "bg-green-100 text-green-700",
  Denied: "bg-red-100 text-red-700",
  Returned: "bg-orange-100 text-orange-700",
  "Receipts Received": "bg-teal-100 text-teal-700",
  "Vouchers Submitted": "bg-indigo-100 text-indigo-700",
  Reimbursement: "bg-cyan-100 text-cyan-700",
  Closed: "bg-slate-100 text-slate-700",
  Cancelled: "bg-amber-100 text-amber-700",
};

export function StatusBadge({ status }: { status: string }) {
  const colorClass = statusColors[status] || "bg-gray-100 text-gray-700";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClass}`}>
      {status}
    </span>
  );
}
