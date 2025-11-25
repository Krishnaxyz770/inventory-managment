# Inventory Frontend

A React-based frontend for managing inventory items and categories.

## Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Set environment variables (optional, defaults to localhost:5000):

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start development server:

```bash
npm start
```

Opens at `http://localhost:3000`

## Building

```bash
npm run build
```

Creates optimized production build in `build/` folder.

## Running with Docker

```bash
docker build -t inventory-frontend .
docker run -p 3000:3000 inventory-frontend
```

Or use `docker-compose up` from the repository root to run both frontend and backend together.

## Features

- **Dashboard**: Overview of inventory statistics (total items, categories, low stock alerts)
- **Items Management**: Create, read, update, delete items with fields for name, SKU, category, quantity, price, location
- **Categories Management**: Manage item categories
- **Search**: Search items by name, SKU, or description
- **Low Stock Alert**: Visual highlight for items with quantity < 10
- **Responsive Design**: Works on desktop and tablet

## API Integration

Frontend communicates with backend API at `/api`:
- Items: GET/POST/PUT/DELETE `/api/items`
- Categories: GET/POST/PUT/DELETE `/api/categories`

Requests are proxied through `package.json` proxy setting (development) or environment variable `REACT_APP_API_URL` (production).
