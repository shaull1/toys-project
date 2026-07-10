const mongoose = require("mongoose");
const Joi = require("joi");

const schema = new mongoose.Schema({
  name:String,
  info:String,
  category:String,
  img_url:String,
  price:Number
})

exports.ToyModel = mongoose.model("toys",schema);

// פונקציה לבדיקת ולדיציה לפי הגוי
exports.validateToy = (_reqBody) => {
  const joiSchema = Joi.object({
    name:Joi.string().min(2).max(99).required(),
    info:Joi.string().min(2).max(500).required(),
    category:Joi.string().min(2).max(50).required(),
    img_url:Joi.string().min(2).max(200),
    price:Joi.number().min(1).max(999).required()
  })
  return joiSchema.validate(_reqBody)
}
