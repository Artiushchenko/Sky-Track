# Sky Track

A full-stack flight tracking platform for monitoring aircraft, routes, and flight statuses through real-time aviation data.

## Overview

Sky Track provides an interactive interface for exploring live air traffic and retrieving flight information from aviation data services.

The application combines a responsive React interface with a Node.js backend for processing and providing flight data.

## Features

- Live aircraft tracking
- Flight status information
- Interactive flight visualization
- Aircraft and route data
- Responsive interface
- Backend API integration
- End-to-end testing

## Tech Stack

- Next.js
- React
- TypeScript
- Vite
- Node.js
- AviationStack API
- Cypress

## Getting Started

### Prerequisites

- Node.js
- Yarn
- AviationStack API key

### Installation

Clone the repository:

```bash
git clone https://github.com/Artiushchenko/Sky-Track.git
cd Sky-Track
```

Install dependencies:

```bash
yarn install
```

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
AVIATIONSTACK_API_KEY=your_api_key
```

Replace the placeholder value with your AviationStack API key.

### Development

Start the frontend:

```bash
yarn dev
```

Start the backend:

```bash
cd backend
yarn dev
```

The application will be available at:

```text
http://localhost:5173
```

## Testing

The project uses Cypress for end-to-end testing.

Open Cypress in interactive mode:

```bash
yarn cypress open
```

Run tests in headless mode:

```bash
yarn cypress run
```

## Project Structure

```text
Sky-Track/
├── backend/            # Node.js backend
├── cypress/            # End-to-end tests
├── public/             # Static assets
├── src/                # Next.js application
├── coverage/           # Test coverage
├── cypress.config.ts   # Cypress configuration
├── vite.config.ts      # Vite configuration
├── package.json        # Project dependencies and scripts
└── yarn.lock           # Dependency lockfile
```

## License

This project is intended for personal and portfolio use.
