var express = require('express');
var router = express.Router();
const Macro  = require('../models').Macro;
const { check, validationResult } = require('express-validator');

//get all the macros
router.get('/', async function(req, res, next) {
    try {
        const allMacro = await Macro.findAll();        
        res.json(allMacro);
    }
    catch(err){
       res.json({message:err});
    }
});

//get a single macro by id
router.get('/:id', async function(req, res, next) {
    try {
        const id = req.params.id;
        const getMacro = await Macro.findByPk(id);
        if(!getMacro){
            res.status(404).send({message:"Macro Not Found"});
        }
        res.json(getMacro);
    }
    catch(err){
       res.json({message:err});
    }
});

//validation
const reqValidators = [
    
    check('title')
        .trim().not().isEmpty().withMessage('Title is required.'),
    
    check('body')
        .trim().not().isEmpty().withMessage('Body is required.')
];

//create a macro
router.post('/', reqValidators , async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try {
        const createMacro = await Macro.create({
            title: req.body.title,
            body:req.body.body
          })
        res.json(createMacro);
    }
    catch(err){
       res.json({message:err});
    }
});

//update a macro
router.put('/:id', reqValidators, async function(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({status: 422, message: errors.array()});
    }

    try{
        const id = req.params.id;
        const macroData = await Macro.findByPk(id);

        if(macroData){
            const updatedMacro = await macroData.update({
                title : req.body.title,
                body :  req.body.body,
            })

            res.json(updatedMacro);
        }
        else{
            res.status(404).send({message:"Macro Not Found"});
        }
    }
    catch(err){
        res.json({message:err});
    }
});

//delete a macro
router.delete('/:id', async function(req, res, next) {
    try {
        const deleteMacro = await Macro.destroy({
            where: {
              id: req.params.id 
            }
          });

        res.json(deleteMacro);
    }
    catch(err){
       res.json({message:err});
    }
});



module.exports = router;