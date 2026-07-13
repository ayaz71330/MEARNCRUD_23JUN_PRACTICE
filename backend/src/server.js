const app = require('./app');
const connectDB = require('./config/db');
const { port } = require('./config/env');

connectDB();

const server = app.listen(port, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${port}`);
  console.log(`API Docs: http://localhost:${port}/api/docs`);
});

process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
