const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const url = req.url;

  // Home - HTML
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>Welcome to my ECX Backend Server</h1>
      <p>Built with native Node.js http module - no frameworks.</p>
      <ul>
        <li><a href="/about">/about</a></li>
        <li><a href="/api/health">/api/health</a></li>
      </ul>
    `);
    return;
  }

  // About - HTML
  if (url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>About</h1>
      <p>This is my Week 1 ECX Backend task.</p>
      <p>I built a lightweight HTTP server using only Node.js built-in http module.</p>
      <a href="/">Back home</a>
    `);
    return;
  }

  // Health check - JSON
  if (url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'OK',
      message: 'Server is running',
      timestamp: new Date().toISOString()
    }));
    return;
  }

  // 404 - for any other path
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    error: 'Not Found',
    message: `Route ${url} does not exist`
  }));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});