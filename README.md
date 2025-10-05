# Rheum Biologics Frontend

A React/TypeScript frontend application for the PBS Biologics Lookup tool, designed for rheumatologists to explore biologics data.

## Features

- Modern React 18 with TypeScript
- Vite for fast development and building
- Responsive design with Tailwind CSS
- Advanced filtering and search capabilities
- Real-time data from backend API
- ARA Links integration for additional resources

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand for state management

## Development

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

## Deployment

This frontend is deployed on Railway using Docker with nginx.

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:4000)

## API Integration

The frontend communicates with the backend API at the following endpoints:
- `/api/drugs` - Drug data
- `/api/brands` - Brand information
- `/api/indications` - Medical indications
- `/api/formulations` - Drug formulations
- `/api/treatment-phases` - Treatment phases
- `/api/hospital-types` - Hospital types
- `/api/schedules` - PBS schedules
- `/api/combinations` - Search combinations

## Features

- **Advanced Search**: Filter combinations by multiple criteria
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Live data from PBS sources
- **ARA Links**: Integration with Australian Rheumatology Association resources
