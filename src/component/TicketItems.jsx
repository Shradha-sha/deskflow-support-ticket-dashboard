
import { useState } from "react";
import { updateTicketStatus } from "../api/ticketsApi";

const TicketItem = ({ ticket, onStatusUpdated }) => {
  const [draftStatus, setDraftStatus] = useState(ticket.status);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      const updatedTicket = await updateTicketStatus(
        ticket.id,
        draftStatus
      );

      onStatusUpdated(updatedTicket);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <tr className="border-b border-gray-200">
      <td className="px-4 py-4 font-medium text-gray-700">
        #{ticket.id}
      </td>

      <td className="px-4 py-4 text-gray-800">
        {ticket.title}
      </td>

      <td className="px-4 py-4">
        <span className="text-sm font-medium text-gray-600">
          {ticket.status}
        </span>
      </td>

      <td className="px-4 py-4">
        <select
          value={draftStatus}
          onChange={(e) => {
            setDraftStatus(e.target.value);
            setError("");
          }}
          aria-label={`Change status for ticket ${ticket.id}`}
          className="border border-gray-300 rounded-md px-2 py-2"
        >
          <option value="Open">Open</option>
          <option value="In progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </td>

      <td className="px-4 py-4">
        <button
          onClick={handleSave}
          disabled={saving || draftStatus === ticket.status}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : "Save"}
        </button>

        {error && (
          <div className="mt-2">
            <p role="alert" className="text-red-600 text-sm">
              {error}
            </p>

            <button
              onClick={handleSave}
              disabled={saving}
              className="text-blue-600 underline text-sm mt-1"
            >
              Retry
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default TicketItem;
