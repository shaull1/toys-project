const express = require("express");
const {ToyModel, validateToy} = require("../models/toyModel")
const router = express.Router();

// שליפת כל הצעצועים - אפשר עם ?category=
router.get("/",async(req,res) => {
  try{
    let filter = {};
    if(req.query.category){
      filter.category = req.query.category;
    }
    const data = await ToyModel.find(filter);
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

// toys/search?s= חיפוש
router.get("/search",async(req,res) => {
  try{
    const searchQ = req.query.s
    const searchExp = new RegExp(searchQ, "i")
    const data = await ToyModel.find({name:searchExp});
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

// שליפה לפי קטגרייה
router.get("/category/:catname",async(req,res) => {
  try{
    const cat = req.params.catname;
    const data = await ToyModel.find({category:cat});
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

router.get("/single/:id",async(req,res) => {
  try{
    const id = req.params.id;
    const data = await ToyModel.findOne({_id:id});
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

// הוספת רשומה חדשב
router.post("/",async(req,res) => {
  const validBody = validateToy(req.body);
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }
  try{
    const toy = new ToyModel(req.body);
    await toy.save();
    res.json(toy);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

// עריכת רשומה לפי איי די
router.put("/:id",async(req,res) => {
  const validBody = validateToy(req.body);
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }
  try{
    const id = req.params.id;
    const data = await ToyModel.updateOne({_id:id},req.body);
    res.json(data)
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})


// מחיקת רשומה
router.delete("/:id",async(req,res) => {
  try{
    const id = req.params.id;
    const data = await ToyModel.deleteOne({_id:id});
    res.json(data)
  }
  catch(err){
    console.log(err);
    res.status(502).json({err})
  }
})

module.exports = router;

module.exports = router;
