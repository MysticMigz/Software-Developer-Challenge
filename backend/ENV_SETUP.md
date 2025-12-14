# Environment Variables Setup

## Creating the .env File

1. Navigate to the `backend` directory
2. Create a new file named `.env` (note the dot at the beginning)
3. Add the following content:

## Required Environment Variables

### For Local Development

Create a `.env` file in the `backend` directory with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
NODE_ENV=development
```

## Variable Explanations

### PORT
- **What it is:** The port number where the backend server will run
- **Default:** 5000 (if not set)
- **Example:** `PORT=5000`
- **Note:** Make sure this port is not already in use

### MONGODB_URI
- **What it is:** MongoDB database connection string
- **Default:** `mongodb://localhost:27017/taskmanagement` (if not set)
- **Local MongoDB:** `mongodb://localhost:27017/taskmanagement`
- **MongoDB Atlas (Cloud):** `mongodb+srv://username:password@cluster.mongodb.net/taskmanagement`
- **With Authentication:** `mongodb://username:password@localhost:27017/taskmanagement`

### NODE_ENV
- **What it is:** Environment mode (development or production)
- **Default:** Not set (treated as production)
- **Options:** 
  - `development` - Shows detailed error messages
  - `production` - Hides error stack traces for security

## Example .env File

```env
# Server Configuration
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/taskmanagement

# Environment
NODE_ENV=development
```

## Using MongoDB Atlas (Cloud Database)

If you're using MongoDB Atlas instead of local MongoDB:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/taskmanagement?retryWrites=true&w=majority
NODE_ENV=development
```

**To get your MongoDB Atlas connection string:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster (or use existing)
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Replace `<dbname>` with `taskmanagement` (or your preferred database name)

## Using Local MongoDB with Authentication

If your local MongoDB requires authentication:

```env
PORT=5000
MONGODB_URI=mongodb://username:password@localhost:27017/taskmanagement?authSource=admin
NODE_ENV=development
```

## Important Notes

1. **Never commit .env to Git** - The `.gitignore` file already excludes it
2. **Keep .env secure** - Don't share it publicly, especially if it contains passwords
3. **Restart server** - After changing .env, restart your server for changes to take effect
4. **No spaces** - Don't put spaces around the `=` sign
5. **No quotes needed** - Values don't need quotes unless they contain spaces

## Troubleshooting

### "Cannot find module 'dotenv'"
- Run: `npm install` in the backend directory

### "MongoDB connection error"
- Make sure MongoDB is running
- Check that MONGODB_URI is correct
- Verify network connectivity if using MongoDB Atlas

### "Port already in use"
- Change PORT to a different number (e.g., 5001, 3001)
- Or stop the process using port 5000

