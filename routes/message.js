var express = require('express');
var router = express.Router();
const Message  = require('../models').Message;
const { check, validationResult } = require('express-validator');

//get all the message
router.get('/', async function(req, res, next) {
    try {
        const messages = await Message.findAll();        
        res.json(messages);
    }
    catch(err){
       res.json({message:err});
    }
});

//get a single message by id
router.get('/:id', async function(req, res, next) {
    try {
        const id = req.params.id;
        const message = await Message.findByPk(id)
        if(!message){
            res.status(404).send({message:"Message Not Found"});
        }
        res.json(message);
    }
    catch(err){
       res.json(err);
    }
});

// validation 
const reqValidators = [
    
    check('body')
        .trim().not().isEmpty().withMessage('Message body is required.'),
    check('userId')
        .trim().not().isEmpty().withMessage('User  is required.'),
    check('ticketId')
        .trim().not().isEmpty().withMessage('Ticket is required.'),       
];

//create a message
router.post('/', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try {
        const createMessage = await Message.create({
            body: req.body.body,
            userId: req.body.userId,
            ticketId: req.body.ticketId,
            internal: req.body.internal
          })
        res.json(createMessage);
    }
    catch(err){
       res.json({message:err});
    }
});

//update a message
router.put('/:id', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try{
        const id = req.params.id;
        const message = await Message.findByPk(id);

        if(message){
            const updatedMessage = await message.update({
                body: req.body.body,
                userId: req.body.userId,
                ticketId: req.body.ticketId,
                internal: req.body.internal
            })

            res.json(updatedMessage);
        }
        else{
            res.status(404).send({message:"Message Not Found"});
        }
    }
    catch(err){
        res.json({message:err});
    }
});

//delete a message
router.delete('/:id', async function(req, res, next) {
    try {
        const deleteMessage = await Message.destroy({
            where: {
              id: req.params.id 
            }
          });

        res.json(deleteMessage);
    }
    catch(err){
       res.json({message:err});
    }
});



module.exports = router;