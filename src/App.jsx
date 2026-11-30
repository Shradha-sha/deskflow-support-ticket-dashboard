
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { getTickets } from "./api/ticketsApi";
import DashboardLayout from "./component/DashboardLayout";
import TicketDashboard from "./component/TicketDashboard";
import TicketPage from "./component/TicketPage";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tickets when app starts
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getTickets();
        setTickets(data);
      } catch (error) {
        console.error("Failed to load tickets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  // Update ticket after successful save
  const handleStatusUpdated = (updatedTicket) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === updatedTicket.id ? updatedTicket : ticket
      )
    );
  };

  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/dashboard"
          element={
            <TicketDashboard
              tickets={tickets}
              loading={loading}
            />
          }
        />

        <Route
          path="/tickets"
          element={
            <TicketPage
              tickets={tickets}
              loading={loading}
              onStatusUpdated={handleStatusUpdated}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
