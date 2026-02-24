const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
	let filePath = '';
	switch (req.url) {
		case '/':
			filePath = path.join(__dirname, '../pages/index.html');
			break;
		case '/about':
			filePath = path.join(__dirname, '../pages/about.html');
			break;
		case '/contact-me':
			filePath = path.join(__dirname, '../pages/contact-me.html');
			break;
		default:
			filePath = path.join(__dirname, '../pages/404.html');
			break;
	}
	fs.readFile(filePath, (err, data) => {
		if (err) {
			res.writeHead(500, { 'Content-Type': 'text/html' });
			res.end('<h1>Server Error</h1>');
		} else {
			res.writeHead(filePath.includes('404.html') ? 404 : 200, { 'Content-Type': 'text/html' });
			res.end(data);
		}
	});
});

server.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
