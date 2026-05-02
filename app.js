const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const PORT = 3000;
const logPath = path.join(__dirname, 'server.log');
const server = http.createServer((req, res) => {
if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    return res.end('Only GET requests are allowed');
    }
if (req.url === '/update-user') {
        const log = `User updated at ${new Date().toLocaleString()}\n`;
        fs.appendFileSync(logPath, log);
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('User updated and logged successfully');
    }

    else if (req.url === '/clear-log') {
        fs.writeFileSync(logPath, '');

        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Log file cleared');
    }

    else if (req.url === '/copy') {
        const copyPath = path.join(__dirname, 'copy.log');

        if (fs.existsSync(logPath)) {
            fs.copyFileSync(logPath, copyPath);

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Log file copied successfully');
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('No log file found to copy');
        }
    }

    else if (req.url === '/server-info') {
        const info = {
            host: os.hostname(),
            os: os.platform(),
            uptime: os.uptime(),
            memory: {
                total: os.totalmem(),
                free: os.freemem()
            }
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info, null, 2));
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Route not found');
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});




