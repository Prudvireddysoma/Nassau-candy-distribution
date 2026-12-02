const app = require('./app');
const env = require('./config/env');

const port = env.PORT;
const server = app.listen(port, () => {
  console.log(`${env.APP_NAME} is running on http://localhost:${port}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Set a different port with the PORT environment variable.`);
  } else {
    console.error('Server failed to start:', err);
  }
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
  process.exit(1);
});
