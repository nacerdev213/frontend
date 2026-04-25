const http = require('http');

const options = {
  hostname: 'localhost',
  port: 8000,
  path: '/api/c/VCARD-DEMO-0001',
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

console.log('Requesting:', `http://${options.hostname}:${options.port}${options.path}`);

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.setEncoding('utf8');
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('BODY:', body);
  });
});

req.on('error', (e) => {
  console.error(`problem with request: ${e.message}`);
});

req.end();
