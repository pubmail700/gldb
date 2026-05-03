const mongoose = require('mongoose');
//const collection = mongodb.db("myDB").collection("myCollection");
const Schema = mongoose.Schema;
  
const UserdataSchema = new Schema({
 email: {type: String,required: false,unique: false,trim: false,minlength: 0},
 score: {type: String,required: false,unique: false,trim: false,minlength: 0},
 date: {type: String,required: false,unique: false,trim: false,minlength: 0},
 startTime: {type: String,required: false,unique: false,trim: false,minlength: 0},
 endTime: {type: String,required: false,unique: false,trim: false,minlength: 0},
 Time: {type: String,required: false,unique: false,trim: false,minlength: 0},
 episode: {type: String,required: false,unique: false,trim: false,minlength: 0},
 eid: {type: String,required: false,unique: false,trim: false,minlength: 0},
 sid: {type: String,required: false,unique: false,trim: false,minlength: 0},
 api_key: {type: String,required: false,unique: false,trim: false,minlength: 0},
}, {
  timestamps: true,
});

const Scorehstry = mongoose.model("Scorehstry",UserdataSchema)

module.exports = Scorehstry;


