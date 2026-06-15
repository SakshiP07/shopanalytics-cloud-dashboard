const express = require('express');
const cors = require('cors');
const { port, corsOrigin, validateEnv } = require('./config/env');
const { testConnection } = require('./config/db');
const apiRoutes = require('./routes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

validateEnv();

const app = express();

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    success: true,
    name: 'ShopAnalytics Retail Intelligence Cloud',
    description: 'AWS Case Study Backend API',
    docs: '/api/health',
  });
});

app.use('/api', apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await testConnection();
    console.log('MySQL database connected successfully.');

    app.listen(port, () => {
      console.log(`ShopAnalytics API running on http://localhost:${port}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();

module.exports = app;
