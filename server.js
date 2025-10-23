const express = require('express');
const fs = require('fs');
const soap = require('soap');
const http = require('http');

// Load WSDL
const wsdl = fs.readFileSync('service.wsdl', 'utf8');

// Service implementation
const service = {
  CalculatorService: {
    CalculatorPort: {
      Add(args) {
        const a = parseInt(args.a, 10);
        const b = parseInt(args.b, 10);
        const result = a + b;
        console.log(`Received Add request: ${a} + ${b} = ${result}`);
        return { result };
      },
    },
  },
};

// Create an Express app
const app = express();
const server = http.createServer(app);

// SOAP endpoint
const soapPath = '/wsdl';
soap.listen(server, soapPath, service, wsdl);

// Optional: basic route
app.get('/', (req, res) => {
  res.send('SOAP Calculator Service is running. Visit /wsdl for the WSDL.');
});

// Start server
const PORT = 8000;
server.listen(PORT, () => {
  console.log(`🚀 SOAP service running at http://localhost:${PORT}${soapPath}?wsdl`);
});
