import  http from 'node:http';
import dotenv from 'dotenv';
dotenv.config();
const port = process.env.port || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    const parameterName = req.url.split('=')[1];
    if (req.url === '/user') {
        res.write('<h1>Hello User</h1>');
    }
    if (req.url === `/?name=${parameterName}`) {
        res.write(`<h1>Hello ${parameterName}</h1>`);
    }
    if (req.url === '/group') {
        res.write('<h1>Hello Group</h1>');
    }
    if (req.url === `/?group=${parameterName}`) {
        res.write(`<h1>Hello ${parameterName}</h1>`);
    }
    res.end();
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}. Press Ctrl+C to finish.`)
});


