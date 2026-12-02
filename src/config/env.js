const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  APP_NAME: process.env.APP_NAME || 'Nassau Candy API'
};
