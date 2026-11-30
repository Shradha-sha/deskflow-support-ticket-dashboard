
import { Ticket, CircleDot, Clock, CheckCircle } from "lucide-react";
import Loading from "./Loading";

const TicketDashboard = ({ tickets, loading }) => {
  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In progress"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  const cards = [
    {
      title: "Total Tickets",
      count: totalTickets,
      icon: Ticket,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Open Tickets",
      count: openTickets,
      icon: CircleDot,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "In Progress",
      count: inProgressTickets,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Resolved Tickets",
      count: resolvedTickets,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
  ];

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Support Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview of your customer support tickets.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <div className={`rounded-lg p-3 ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-gray-800">
                {card.count}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TicketDashboard;
