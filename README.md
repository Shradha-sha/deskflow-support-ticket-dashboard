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


## AI Disclosure

ChatGPT was used selectively for guidance on a few implementation details, particularly for dynamically updating dashboard summary cards based on ticket status changes and resolving some code issues.

The ticket data, mock API integration, loading state, status filtering, ticket listing, UI styling, and status change functionality were implemented as part of the development work.

The main functionalities and production build were tested and verified.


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

### 6.Empty Filter State
![Empty Filter State](screenshots/No-Data.png)