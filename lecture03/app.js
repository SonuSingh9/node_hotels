// const http = require('http');

// const server = http.createServer((req, res) => {
//     console.log(req);
//     if (req.url === '/') {
//         res.setHeader('Content-Type', 'Text/html');
//         res.write('<html>');
//         res.write('<head><title>Complete Coding</title></head>')
//         res.write('<body><h1>Welcome to my world</h1></body>')
//         res.write('</html>');
//         return res.end()
//     } else if (req.url === '/products') {
//         res.setHeader('Content-Type', 'Text/html');
//         res.write('<html>');
//         res.write('<head><title>Complete Coding</title></head>')
//         res.write('<body><h1>This is my products</h1></body>')
//         res.write('</html>');
//         return res.end()
//     }
//     res.setHeader('Content-Type', 'Text/html');
//     res.write('<html>');
//     res.write('<head><title>Complete Coding</title></head>')
//     res.write('<body><h1>Like / Share / Subscribe</h1></body>')
//     res.write('</html>');
//     res.end()
//     process.exit()
// })
// const PORT = 3000;
// server.listen(PORT, () => {
//     console.log(`Server is running on address http://localhost:${PORT}`)
// })

const math = require('./math')

console.log(math(2, 4))