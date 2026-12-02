# Nassau Candy

A complete Node.js API project for Nassau Candy, using Express and dotenv.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   copy .env.example .env
   ```
3. Run the app:
   ```bash
   npm start
   ```

   If port `3000` is already in use, run:
   ```powershell
   $env:PORT=3001; npm start
   ```

4. For development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api` - returns application metadata
- `GET /api/health` - returns service health information
- `GET /api/candies` - returns a sample list of candies

## Project Structure

- `src/index.js` - application bootstrap
- `src/app.js` - Express app configuration
- `src/routes/` - API route definitions
- `src/controllers/` - request handlers
- `src/middleware/` - error handling middleware
- `src/config/env.js` - environment configuration
- `tests/app.test.js` - API tests

## Scripts

- `npm start` - start the app
- `npm run dev` - start the app with `nodemon`
- `npm test` - run tests with `jest`
