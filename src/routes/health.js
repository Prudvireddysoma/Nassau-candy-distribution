const express = require('express');
const { getStatus } = require('../controllers/healthController');

const router = express.Router();

router.get('/', getStatus);

module.exports = router;
