var express = require('express');
var router = express.Router();
const Channel  = require('../models').Channel;

//get all the channel
router.get('/', async function(req, res, next) {
    try {
        const allChannel = await Channel.findAll();        
        res.json(allChannel);
    }
    catch(err){
       res.json({message:err});
    }
});

//get a single channel by id
router.get('/:id', async function(req, res, next) {
    try {
        const getChannel = await Channel.findByPk(id)
        res.json(getChannel);
    }
    catch(err){
       res.json({message:err});
    }
});

//create a channel
router.post('/', async function(req, res, next) {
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
router.put('/:id', async function(req, res, next) {
    try{
        const channel = await Channel.findByPk({ where: { id: req.params.id } });

        if(channel){
            const updatedChannel = await channel.update({
                name : req.body.name,
            })

            res.json(updatedChannel);
        }
        else{
            res.status(404).send("Channel Not Found");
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