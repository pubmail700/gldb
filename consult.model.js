const mongoose = require('mongoose');
//const collection = mongodb.db("myDB").collection("myCollection");
const Schema = mongoose.Schema;
  
const ConsultSchema = new Schema({
 fullname: {type: String,required: false,unique: false,trim: false,minlength: 0},
 email: {type: String,required: false,unique: false,trim: false,minlength: 0},
 company: {type: String,required: false,unique: false,trim: false,minlength: 0},
 Password: {type: String,required: false,unique: false,trim: false,minlength: 0},
 project: {type: String,required: false,unique: false,trim: false,minlength: 0},
 api_key: {type: String,required: false,unique: false,trim: false,minlength: 0},
}, {
  timestamps: true,
});

const Consult = mongoose.model("Consult",ConsultSchema)

module.exports = Consult;


