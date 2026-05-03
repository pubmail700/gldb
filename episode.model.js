const mongoose = require('mongoose');
//const collection = mongodb.db("myDB").collection("myCollection");
const Schema = mongoose.Schema;
  
const UserdataSchema = new Schema({
  Date: {type: String,required: false,unique: false,trim: false,minlength: 0},
  firstevent: {type: String,required: false,unique: false,trim: false,minlength: 0},
  startTime: {type: String,required: false,unique: false,trim: false,minlength: 0},
  episode: {type: String,required: false,unique: false,trim: false,minlength: 0},
  eid: {type: String,required: false,unique: false,trim: false,minlength: 0},
  api_key: {type: String,required: false,unique: false,trim: false,minlength: 0}
}, {
  timestamps: true,
});

const Episode = mongoose.model("Episode",UserdataSchema)

module.exports = Episode;


