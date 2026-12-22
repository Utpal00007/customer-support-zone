const ResolvedList = ({ ticket }) => {
  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-4">
      <h3 className="font-medium text-[#34485A]">{ticket.title}</h3>

      <p className="mt-2 text-sm text-green-700">Resolved successfully</p>
    </div>
  );
};

export default ResolvedList;
