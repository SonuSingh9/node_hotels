const mongoose = require('mongoose');
const { type } = require('node:os');

const menuSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    price:{
        type: Number,
        required: true,
    },
    taste:{
        type: String,
        enun: ['sweet', 'spicy', 'sour'],
        required: true
    },
    is_drink:{
        type: Boolean,
        default: false
    },
    ingrediants:{
        type: [String],
        default: [],
    },
    num_sales:{
        type: Number,
        default: 0
    }
})

const menuItem = mongoose.model('Menu', menuSchema);
module.exports = menuItem;