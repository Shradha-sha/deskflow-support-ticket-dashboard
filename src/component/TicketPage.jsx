
import { useState } from "react";
import TicketList from "./TicketList";
import StatusFilter from "./StatusFilter";
import Loading from "./Loading";

const TicketPage = ({ tickets, loading, onStatusUpdated }) => {
  const [filter, setFilter] = useState("All");

  const filteredTickets = tickets.filter((ticket) => {
    return filter === "All" || ticket.status === filter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          All Tickets
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and track customer support tickets.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Ticket List
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Total tickets: {tickets.length}
            </p>
          </div>

          <StatusFilter
            filter={filter}
            setFilter={setFilter}
          />
        </div>

        {loading ? (
          <Loading />
        ) : (
          <TicketList
            tickets={filteredTickets}
            onStatusUpdated={onStatusUpdated}
          />
        )}
      </div>
    </div>
  );
};

export default TicketPage;
