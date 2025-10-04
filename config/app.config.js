const dotenv = require("dotenv");

dotenv.config();

const configuration = {
  app: {
    port: process.env.APP_PORT || 3000,
  },
};

module.exports = configuration;
