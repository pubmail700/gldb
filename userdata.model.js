const mongoose = require('mongoose');
//const collection = mongodb.db("myDB").collection("myCollection");
const Schema = mongoose.Schema;
  
const UserdataSchema = new Schema({
 fullname: {type: String,required: false,unique: false,trim: false,minlength: 0},
 email: {type: String,required: false,unique: false,trim: false,minlength: 0},
 phone: {type: String,required: false,unique: false,trim: false,minlength: 0},
 Password: {type: String,required: false,unique: false,trim: false,minlength: 0},
 Dob: {type: String,required: false,unique: false,trim: false,minlength: 0},
 gender: {type: String,required: false,unique: false,trim: false,minlength: 0},
 hdyhau: {type: String,required: false,unique: false,trim: false,minlength: 0},
 refcode: {type: String,required: false,unique: false,trim: false,minlength: 0},
 api_key: {type: String,required: false,unique: false,trim: false,minlength: 0},
 v_s: {type: String,required: false,unique: false,trim: false,minlength: 0},
}, {
  timestamps: true,
});

const Userdata = mongoose.model("Userdata",UserdataSchema)

module.exports = Userdata;


