# Crypto Dashboard Prototype

This project is a basic prototype for a cryptocurrency dashboard, displaying live prices fetched from the CoinGecko API. It consists of a Node.js backend and a React frontend.

## Project Structure

- `backend/`: Contains the Node.js Express server.
- `frontend/`: Contains the React application.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### 1. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
   The backend server will run on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (if you haven't already):
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm start
   ```
   The frontend application will open in your browser, usually at `http://localhost:3000`. **Ensure the backend server is running before starting the frontend.**

## API Used

- **CoinGecko API:** Used to fetch live cryptocurrency prices.