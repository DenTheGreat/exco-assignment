# Shopping List

A shopping list management application built with React, TypeScript, and Tailwind CSS.

## Prerequisites

- Node.js 18+
- Shopping List API running locally (default: `http://localhost:3000`)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

The `.env` file contains the API base URL. Adjust if your backend runs on a different port:

```
VITE_API_URL=http://localhost:3000/api
```

3. Start the backend API server before running the frontend.

## Development

```bash
npm run dev
```

Opens the app at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```