# Backend API

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory with the following content:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
NODE_ENV=development
```

3. Make sure MongoDB is running on your system.

4. Start the development server:
```bash
npm run dev
```

Or start the production server:
```bash
npm start
```

5. Run tests:
```bash
npm test
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API endpoint documentation.


