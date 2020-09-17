var express = require('express');
var router = express.Router();
const Ticket  = require('../models').Ticket;
const Message  = require('../models').Message;
const { check, validationResult } = require('express-validator');

//get all the ticket
router.get('/', async function(req, res, next) {
    try {
        const tickets = await Ticket.findAll({ include: Message});        
        res.json(tickets);
    }
    catch(err){
       res.json({message:err});
    }
});

//get a single ticket by id
router.get('/:id', async function(req, res, next) {
    try {
        const id = req.params.id;
        const ticket = await Ticket.findByPk(id, { include: Message})
        if(!ticket){
            res.status(404).send({message:"Ticket Not Found"});
        }
        res.json(ticket);
    }
    catch(err){
       res.json(err);
    }
});

// validation for create a ticket
const reqValidators = [
    
    check('title')
        .trim().not().isEmpty().withMessage('Title is required.'),
    check('status')
        .trim().not().isEmpty().withMessage('Status is required.'),
    check('priority')
        .trim().not().isEmpty().withMessage('Priority is required.'),
    check('userId')
        .trim().not().isEmpty().withMessage('User id is required.'),
    check('channelId')
        .trim().not().isEmpty().withMessage('Channel id required.'),
        
];

//create a ticket
router.post('/', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try {
        const createTicket = await Ticket.create({
            title: req.body.title,
            status: req.body.status,
            priority: req.body.priority,
            userId: req.body.userId,
            channelId: req.body.channelId,
          })
        res.json(createTicket);
    }
    catch(err){
       res.json({message:err});
    }
});

// validation for ticket update
const reqUpdateValidators = [
    
    check('title')
        .trim().not().isEmpty().withMessage('Title is required.'),
    check('status')
        .trim().not().isEmpty().withMessage('Status is required.'),
    check('priority')
        .trim().not().isEmpty().withMessage('Priority is required.'),
    check('channelId')
        .trim().not().isEmpty().withMessage('Channel id required.'),
        
];

//update a ticket
router.put('/:id', reqUpdateValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try{
        const id = req.params.id;
        const ticket = await Ticket.findByPk(id);

        if(ticket){
            const updatedTicket = await ticket.update({
                title: req.body.title,
                status: req.body.status,
                priority: req.body.priority,
                channelId: req.body.channelId,
            })

            res.json(updatedTicket);
        }
        else{
            res.status(404).send({message:"Ticket Not Found"});
        }
    }
    catch(err){
        res.json({message:err});
    }
});

//delete a ticket
router.delete('/:id', async function(req, res, next) {
    try {
        const deleteTicket = await Ticket.destroy({
            where: {
              id: req.params.id 
            }
          });

        res.json(deleteTicket);
    }
    catch(err){
       res.json({message:err});
    }
});



module.exports = router;