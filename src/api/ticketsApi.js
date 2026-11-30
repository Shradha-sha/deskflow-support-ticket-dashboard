
import { initialTickets } from "../data/tickets";

// Simulate API delay
const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Mock database
let tickets = [...initialTickets];

// Track failed save attempts
const failedSaveAttempts = new Set();

// Fetch all tickets
export const getTickets = async () => {
  await delay(1000);

  return [...tickets];
};

// Update ticket status
export const updateTicketStatus = async (ticketId, newStatus) => {
  await delay(800);

  // First save attempt will fail
  if (!failedSaveAttempts.has(ticketId)) {
    failedSaveAttempts.add(ticketId);

    throw new Error(
      "Failed to save status. Please try again."
    );
  }

  // Retry will successfully update the ticket
  tickets = tickets.map((ticket) =>
    ticket.id === ticketId
      ? { ...ticket, status: newStatus }
      : ticket
  );

  return tickets.find((ticket) => ticket.id === ticketId);
};
