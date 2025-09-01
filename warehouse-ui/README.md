# SmartBins Warehouse UI

A React application for managing the SmartBins warehouse system. This application provides an interface for managing medicines, processing orders, and monitoring active orders.

## Features

- **Add/Update Medicine**: Add new medicines or update existing quantities in bins
- **Orders Management**: View and process pending orders
- **Active Orders**: Monitor and complete active orders

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env` and update `VITE_API_BASE_URL` if needed (defaults to `http://localhost:8000`)

3. Start the development server:
   ```bash
   npm start
   ```
   or
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` / `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## API Integration

The application connects to a backend API with the following endpoints:

- `POST /add-or-update-medicine` - Add or update medicine inventory
- `GET /orders` - List all orders
- `POST /process-order/{orderId}` - Process a specific order
- `GET /active-orders` - List active orders
- `POST /complete-order/{orderId}` - Complete a specific order

## Project Structure

```
src/
├── components/
│   ├── AddMedicineForm.jsx
│   ├── Orders.jsx
│   └── ActiveOrders.jsx
├── api.js
├── App.jsx
└── main.jsx
```
