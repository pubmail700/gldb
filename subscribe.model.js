const mongoose = require('mongoose');
//const collection = mongodb.db("myDB").collection("myCollection");
const Schema = mongoose.Schema;
  
const SubscribeSchema = new Schema({
 fullname: {type: String,required: false,unique: false,trim: false,minlength: 0},
 email: {type: String,required: false,unique: false,trim: false,minlength: 0},
 phone: {type: String,required: false,unique: false,trim: false,minlength: 0},
 api_key: {type: String,required: false,unique: false,trim: false,minlength: 0},
 v_s: {type: String,required: false,unique: false,trim: false,minlength: 0},
}, {
  timestamps: true,
});

const Subscribe = mongoose.model("Subscribe",SubscribeSchema)

module.exports = Subscribe;


