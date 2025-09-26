// Express configuration
const express = require('express');
const cors = require('cors');
const path = require('path');

const setupExpress = (app) => {
  // Enable CORS
  app.use(cors());
  
  // Parse JSON request body
  app.use(express.json());
  
  // Parse URL-encoded request body
  app.use(express.urlencoded({ extended: true }));
  
  // Serve static files if needed
  app.use(express.static(path.join(__dirname, '../../public')));
  
  return app;
};

module.exports = setupExpress;
