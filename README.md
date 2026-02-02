# TreeSim - Tree Growth Simulator

An interactive educational web application that simulates tree growth based on real climate data and research-based models. Learn how location, species selection, and care practices affect tree survival and growth.

## Features

- **Interactive Location Selection**: Click on a map or search for any location worldwide
- **16 Tree Species**: Each with accurate hardiness zones, growth rates, and environmental tolerances
- **Climate-Based Simulation**: Uses real temperature and precipitation data to model growth
- **Monte Carlo Risk Assessment**: Calculates survival probability based on environmental stressors
- **Visual Timeline**: Watch your tree's journey through seasons and weather events
- **Educational Content**: Learn the science behind tree survival and urban forestry challenges

## Why This Matters

Up to 50% of newly planted urban trees die within the first 5 years due to poor species selection, inadequate care, or unsuitable site conditions. TreeSim helps users understand:

- How USDA Hardiness Zones affect tree survival
- Why matching species to climate is critical
- The significant impact of proper care during establishment

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui component library
- React-Leaflet for maps
- Recharts for data visualization
- TanStack React Query for data fetching

### Backend
- Node.js with Express
- TypeScript (ESM modules)
- Zod for runtime validation

### External APIs
- OpenStreetMap Nominatim (geocoding)
- Open-Meteo (climate data)
- OpenStreetMap (map tiles)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/treesim.git
cd treesim

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5000`

### Building for Production

```bash
npm run build
```

This creates optimized bundles in the `dist` directory.

## Project Structure

```
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and data
├── server/               # Express backend
│   ├── routes.ts         # API routes
│   └── simulation-engine.ts  # Core simulation logic
├── shared/               # Shared types and schemas
│   └── schema.ts         # Zod schemas
└── script/               # Build scripts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/species` | Returns all available tree species with their profiles |
| POST | `/api/simulate` | Runs growth simulation for given parameters |

### Simulation Request Body

```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "speciesId": "quercus-rubra",
  "plantingDate": "2024-04-15",
  "timeHorizonMonths": 60,
  "careLevel": "basic",
  "treeName": "My Oak"
}
```

## Data Sources

- **Climate Data**: Open-Meteo API with ERA5 reanalysis data
- **Species Information**: USDA Plant Database, Arbor Day Foundation
- **Growth Models**: Forest Inventory and Analysis (FIA) data
- **Geocoding**: OpenStreetMap Nominatim

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Disclaimer

TreeSim is for educational purposes only. For actual planting decisions, consult local arborists, cooperative extension services, and native plant societies.
