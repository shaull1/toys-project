const mongoose = require("mongoose");
const toysData = require("../json/toys.json");
const {ToyModel} = require("../models/toyModel");

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/TOYS');
  console.log("monogo connect TOYS local");

  const count = await ToyModel.countDocuments();
  if(count > 0){
    console.log("יש כבר מוצרים בקולקשן - לא מוסיף שוב");
    process.exit(0);
  }

  await ToyModel.insertMany(toysData);
  console.log("12 מוצרים נוספו בהצלחה");
  process.exit(0);
}
