const mongoose = require('mongoose');
require('dotenv').config();

//const mongoURL = 'mongodb://localhost:27017/hotels'
const mongoURL = process.env.DB_URL;

mongoose.connect(mongoURL)
    .then(() => console.log('Connected to mongo DB Server'))
    .catch((err) => console.error('Mongo Db Connection error :', err));

const db = mongoose.connection;

db.on('connected', () => {
    console.log('Connected to mongo DB Server')
});

db.on('disconnected', () => {
    console.log('Disonnected to mongo DB Server')
});

db.on('error', (err) => {
    console.log('Mongo Db Connection error :', err)
});

module.exports = db;