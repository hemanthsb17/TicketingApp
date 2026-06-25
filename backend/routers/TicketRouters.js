const express = require('express');

const router = express.Router();

const Ticket = require('../model/ticket');

router.post('/', async (req, res) => {

  try {

    const newTicket = new Ticket({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      createdBy: req.body.createdBy
    });

    const savedTicket =
      await newTicket.save();

    res.status(201).json(savedTicket);

  } catch (err) {

    res.status(400).json({
      message: "Failed to save ticket",
      error: err.message
    });

  }

});

router.get('/',async(req,res)=>{
  try{
    const Tickets= await Ticket.find();
    res.json(Tickets);
  }catch(err){
    res.status(500).json({message:"failed to retrive students",error:err.message})
  }
})


router.patch('/:id', async (req, res) => {
  try {
    const updatedInfo = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedInfo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// router.patch()
router.delete('/:id',async(req,res)=>{
  try{
    await Ticket.findByIdAndDelete(req.params.id);
    resw.jason({message:'Deleted'});
  }catch(err)
  {
    res.json(400).jason({error:err.message});
  }
  
});  

module.exports = router;

