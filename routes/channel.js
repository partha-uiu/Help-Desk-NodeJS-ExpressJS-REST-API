var express = require('express');
var router = express.Router();
const Channel  = require('../models').Channel;
const Ticket  = require('../models').Ticket;
const { check, validationResult } = require('express-validator');

//get all the channel
router.get('/', async function(req, res, next) {
    try {
        const allChannel = await Channel.findAll({ include: Ticket});        
        res.json(allChannel);
    }
    catch(err){
       res.json({message:err});
    }
});

//get a single channel by id
router.get('/:id', async function(req, res, next) {
    try {
        const id = req.params.id;
        const getChannel = await Channel.findByPk(id, { include: Ticket})
        if(!getChannel){
            res.status(404).send({message:"Channel Not Found"});
        }
        res.json(getChannel);
    }
    catch(err){
       res.json(err);
    }
});

// validation 
const reqValidators = [
    
    check('name')
        .trim().not().isEmpty().withMessage('Name is required.')
        .isLength({max:100}).withMessage('Name length should be maximum 100 characters long.'),
];

//create a channel
router.post('/', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try {
        const createChannel = await Channel.create({
            name: req.body.name,
          })
        res.json(createChannel);
    }
    catch(err){
       res.json({message:err});
    }
});

//update a channel
router.put('/:id', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try{
        const id = req.params.id;
        const channel = await Channel.findByPk(id);

        if(channel){
            const updatedChannel = await channel.update({
                name : req.body.name,
            })

            res.json(updatedChannel);
        }
        else{
            res.status(404).send({message:"Channel Not Found"});
        }
    }
    catch(err){
        res.json({message:err});
    }
});

//delete a channel
router.delete('/:id', async function(req, res, next) {
    try {
        const deleteChannel = await Channel.destroy({
            where: {
              id: req.params.id 
            }
          });

        res.json(deleteChannel);
    }
    catch(err){
       res.json({message:err});
    }
});



module.exports = router;