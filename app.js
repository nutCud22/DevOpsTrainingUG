const http = require('http');
const server = http.createServer((req, res) => {
    res.write("Hello Fafa Here is Your DevOps Starter Project!");
    res.end();
});
server.listen(3000);
