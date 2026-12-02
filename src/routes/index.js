const express = require('express');
const healthRoutes = require('./health');
const candyRoutes = require('./candies');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    app: 'Nassau Candy API',
    version: '0.1.0',
    uptime: process.uptime()
  });
});

router.use('/health', healthRoutes);
router.use('/candies', candyRoutes);

module.exports = router;
