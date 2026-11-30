# DeskFlow – Support Ticket Dashboard

A React-based Support Ticket Dashboard to manage and track support tickets.

## Features
- Dashboard with ticket summary cards
- View all support tickets
- Filter tickets by status
- Update ticket status
- Asynchronous mock API
- Loading state
- Error handling with retry functionality
- Responsive dashboard layout

## Tech Stack
- React.js
- JavaScript
- Tailwind CSS
- React Router
- Lucide React

## Getting Started

1. Clone the repository.
2. Install dependencies:

   npm install

3. Start the development server:

   npm run dev

4. Open the local URL shown in the terminal.

## Error Handling Test

- Select a different status for a ticket.
- Click Save. The first save attempt will fail.
- An error message and Retry option will appear.
- Click Retry.
- The status will update successfully.

## AI Disclosure

ChatGPT was used for guidance during development and debugging.

## Self-Checks
- Verified ticket loading.
- Verified status filters.
- Verified status updates.
- Verified first save failure.
- Verified error message and retry functionality.
- Verified successful retry and dashboard count updates.

## Screenshots

### 1. Dashboard Overview
![Dashboard Overview](screenshots/Dashboard-cards.png)

### 2. Ticket List & Status Filter
![Ticket List](screenshots/Tickets,filter-dropdown.png)

### 3. Error Handling
![Save Error](screenshots/Save-error.png)

### 4. Successful Status Update
![Status Updated](screenshots/Successful-status-update.png)

### 5. Dashboard After Status Update
![Updated Dashboard](screenshots/Updated-dashboard-cards.png)