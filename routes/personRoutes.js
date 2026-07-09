const express = require('express');
const router = express.Router();
const Person = require('../models/person');

router.post('/', async(req, res) => {
   try{
     const data = req.body;

    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log('Data Saved successfully');
    res.status(200).json(response);
   } catch(err){
    console.log(err);
    res.status(500).json({err: 'Internal Server error'});
   }
})


router.get('/', async (req, res) => {
    try{
        const data = await Person.find();
        console.log('Data fetch successfully');
        res.status(200).json(data);
    }catch(error){
        res.status(500).json({error: 'Internal Server error'});
    }
})

router.get('/:workType', async(req, res) => {
    try{
        const workType = req.params.workType;
        if(workType == 'Chef' || workType == 'Waiter' || workType == 'Manager'){
            const response = await Person.find({work: workType});
            console.log('Response fetched');
            res.status(200).json(response);
        }else{
            res.status(404).json({error: "Invalid work type"})
        }
    }catch(error){
        res.status(500).json({error: 'Invalid Server Error'})
    }
})

router.put('/:id', async(req, res) => {
    try{
        const personId = req.params.id;
        const updatedPersonData = req.body;
        const response = await Person.findByIdAndUpdate(personId, updatedPersonData, {
            new: true,
            runValidators: true,
        })
        if(!response){
            return res.status(404).json({error: 'Person not found'});
        }
        console.log('Data updated');
        res.status(200).json({response});
    }catch(err){
        res.status(500).json({err: 'Invalid server error'})
    }
})

router.delete('/:id', async(req, res) =>{
    try{
        const personId = req.params.id;

        const deletePerson = await Person.findByIdAndDelete(personId);

         if(!deletePerson){
            return res.status(404).json({error: 'Person not found'});
        }
        console.log('Data deleted');
        res.status(200).json({message: 'Person deleted successfully'});
    }catch(error){
        res.status(500).json({error: "Invalid server error"})
    }
})

module.exports = router;