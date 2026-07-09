const express = require('express');
const router = express.Router();
const menuItem = require('../models/menu');
const { error } = require('node:console');

router.post('/', async(req, res) => {
    try{
        const data = req.body;
        
        const newItem = new menuItem(data);
        const response = await newItem.save();
        console.log('Menu saved seccessfuly');
        res.status(200).json(response);
    }catch(error){
        console.log(error);
        res.status(500).json({error: 'Internal server error'})
    }
})

router.get('/', async(req, res) => {
    try{
        const data = await menuItem.find();
        console.log("Data fetch successfully");
        res.status(200).json(data);
    }catch(error){
        res.status(500).json({error: 'Internal Server error'});
    }
})

router.get('/:taste', async(req, res) => {
    try{
        const taste = req.params.taste;
        if(taste == 'sweet' || taste == 'spicy' || taste == 'sour'){
            const response = await menuItem.find({taste: taste});
            console.log('response fetched');
            res.status(200).json(response);
        }else{
            res.status(404).json({error: 'Invalid taste type'})
        }
    }catch(error){
        res.status(500).json({error: 'Internal Server error'})
    }
})

router.put('/:id', async(req, res) => {
    try{
        const itemId = req.params.id;
        const updatedItem = req.body;
        const response = await menuItem.findByIdAndUpdate(itemId, updatedItem, {
            new : true,
            runValidators: true,
        })
        if(!response){
            return res.status(404).json({message: 'Item not found'});
        }
        console.log('Data updated');
        res.status(200).json({response})
    }catch(error){
        res.status(500).json({error: 'Internal Server error'});
    }
})

router.delete('/:id', async(req, res) => {
    try{
        const itemId = req.params.id;
        const deleteItem = await menuItem.findByIdAndDelete(itemId);
        if(!deleteItem){
            return res.status(404).json({error: 'Item not found'})
        }
        console.log('Item deleted successfully');
        res.status(200).json({message: 'Item deleted successfully'})
    }catch(error){
        res.status(500).json({error: 'Internal Server error'})
    }
})


module.exports = router;