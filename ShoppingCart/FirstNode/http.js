// const http = require('http');
// let PORT = 3000;
// // Create a server object
// const server = http.createServer((req, res) => {
//   // Set the response HTTP header with HTTP status and Content type
//   res.writeHead(200, { 'Content-Type': 'text/plain' });

//   // Send the response body as 'Hello, World!'
//   res.end('Hello, World!\n');
// });

// // Define the port to listen on const PORT = 3000;

// // Start the server and listen on the specified port
// server.listen(PORT, 'localhost', () => {
//   console.log(`Server running at http://localhost:${PORT}/`);
// });

const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/users') {
        
        res.writeHead(200, {
            'content-Type': 'application/json'
        });

        res.end(JSON.stringify([
            { id: 1, name: 'Runesh' },
            { id: 2, name: 'Subbu' }
        ]));

        return;
    }
})
server.listen(3000);

// const http = require('http');

// const server = http.createServer((req, res) => {

//     if (req.method === 'GET' && req.url === '/users') {

//         res.writeHead(200, {
//             'Content-Type': 'application/json'
//         });

//         res.end(JSON.stringify([
//             { id: 1, name: 'John' },
//             { id: 2, name: 'Alice' }
//         ]));

//         return;
//     }
//     if (req.method === 'GET' && req.url === '/nalli') {

//         res.writeHead(200, {
//             'Content-Type': 'application/json'
//         });

//         res.end(JSON.stringify([
//             { id: 1, name: 'Subbu' },
//             { id: 2, name: 'Yelumbu' }
//         ]));

//         return;
//     }

//     res.writeHead(404);
//     res.end('Not Found');
// });

// server.listen(3000);

