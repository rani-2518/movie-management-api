const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Movie Management API (MongoDB)', version: '1.0.0' }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJSDoc(options);
