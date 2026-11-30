
const StatusFilter = ({ filter, setFilter }) => {
  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="status-filter"
        className="font-medium text-gray-700"
      >
        Filter by Status:
      </label>

      <select
        id="status-filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>
    </div>
  );
};

export default StatusFilter;
