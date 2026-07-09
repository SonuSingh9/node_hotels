const express = require('express');
const app = express();
const db = require('./db')
const person = require('./models/person')


const bodyParser = require('body-parser');
const { error } = require('node:console');
app.use(bodyParser.json())

const personRoutes = require('./routes/personRoutes');
const menuRoutes = require('./routes/menuRoutes')

app.get('/', (req, res)=>{
    res.send('Welcome to my database');
});

app.use('/person', personRoutes);

app.use('/menu', menuRoutes);









const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});