const http = require('http');
const express = require('express')

const app = express();

app.get('/', (req,res) => {
    return res.send('Hello from home page')
})

app.get('/about', (req, res) => {
    return res.send("Hello from about page " + 'hey ' + req.query.name + ' your age is ' + req.query.age)
})

const PORT = 3000;
app.listen(PORT, ()=> console.log('Server started on 3000'))