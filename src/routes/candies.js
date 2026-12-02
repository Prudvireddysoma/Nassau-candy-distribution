const express = require('express');
const { getCandies } = require('../controllers/candyController');

const router = express.Router();

router.get('/', getCandies);

module.exports = router;
