# Product Explorer

A React e-commerce product explorer created for Web Engineering Assignment 1.

## Features

- Product list fetched from the DummyJSON API
- Loading, error and empty states
- 500ms debounced search using a custom `useDebounce` hook
- Category filtering
- Dynamic product detail route
- Cart with add, remove and quantity controls
- Context API and `useReducer` state management
- Cart persistence through `localStorage`
- Responsive layout

## Setup

```bash
npm install
npm run dev
```

Open the local address shown by Vite.

## Production build

```bash
npm run build
npm run preview
```
