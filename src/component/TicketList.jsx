
import TicketItem from "./TicketItems";
const TicketList = ({ tickets, onStatusUpdated }) => {
  if (tickets.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-500 text-lg">
          No tickets found for this status.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-gray-200">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-4 text-sm font-semibold text-gray-600">
              Ticket ID
            </th>

            <th className="px-4 py-4 text-sm font-semibold text-gray-600">
              Title
            </th>

            <th className="px-4 py-4 text-sm font-semibold text-gray-600">
              Current Status
            </th>

            <th className="px-4 py-4 text-sm font-semibold text-gray-600">
              Change Status
            </th>

            <th className="px-4 py-4 text-sm font-semibold text-gray-600">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <TicketItem
              key={ticket.id}
              ticket={ticket}
              onStatusUpdated={onStatusUpdated}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TicketList;
