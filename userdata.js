const router = require('express').Router();
const Userdtata = require('./userdata.model');
const axios = require('axios');
const Codegen = require('./Codegen_server');
//const cors = require('cors');

router.route('/').post((req, res) => {
    Userdtata.find()
    .then(test => res.json(test))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/score').post((req, res) => {
  const email = req.body.email;
  Userdtata.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/keykey').post((req, res) => {
  const api_key = req.body.api_key;
  Userdtata.find({api_key:api_key})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/len').post((req, res) => {
  Userdtata.countDocuments()
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/log').post((req, res) => {
  const email = req.body.email;
  Userdtata.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/rand').post((req, res) => {
  Userdtata.aggregate()
  .then(test => res.json(test))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/add').post((req, res) => {
  const fullname = req.body.fullname
  const email  = req.body.email
  const phone = req.body.phone
  const Password = req.body.Password
  const Dob = req.body.Dob
  const gender = req.body.gender
  const hdyhau = req.body.hdyhau
  const refcode = req.body.refcode
  const api_key = req.body.api_key
  const v_s = req.body.v_s

 const userData = new Userdtata({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Userdtata Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));
});



//--     ---      ---   POST     ---      ---     ---

router.route('/gl_api/v2/create_account').post((req, res) => {
  
    axios.post("http://127.0.0.1:4000/user/find",{email:req.body.email})
    .then(function (rs){ 
      if(JSON.stringify(rs.data)==="[]"){ 
 if(
  req.body.fullname.length<=1||
  req.body.email.length<=1||
  req.body.phone.length<=1||
  req.body.Password.length<=1||
  req.body.Dob.length<=1||
  req.body.gender.length<=1||
  req.body.hdyhau.length<=1 ){
res.json('Empty fields')
 }else{ 
//console.log(req.body)
  const fullname = req.body.fullname
  const email  = req.body.email
  const phone = req.body.phone
  const Password = req.body.Password
  const Dob = req.body.Dob
  const gender = req.body.gender
  const hdyhau = req.body.hdyhau
  const refcode = ""
  const api_key = "kkkkkkkkeeeeeeeeeeeyyyyyyyyyy"
  const v_s = ""

 const userData = new Userdtata({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Userdtata Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));
 }


      }else{
        res.json('Userdtata already exist')
      }


    })
    .catch(function (error) {  });
});



//--     ---      ---   GET     ---      ---     ---

router.route('/gl_api/v2/create_account').get((req, res) => {
  
    axios.post("http://127.0.0.1:4000/user/find",{email:req.body.email})
    .then(function (rs){ 
      if(JSON.stringify(rs.data)==="[]"){ 
 if(
  req.body.fullname.length<=1||
  req.body.email.length<=1||
  req.body.phone.length<=1||
  req.body.Password.length<=1||
  req.body.Dob.length<=1||
  req.body.gender.length<=1||
  req.body.hdyhau.length<=1 ){
res.json('Empty fields')
 }else{ 
//console.log(req.body)
  const fullname = req.body.fullname
  const email  = req.body.email
  const phone = req.body.phone
  const Password = req.body.Password
  const Dob = req.body.Dob
  const gender = req.body.gender
  const hdyhau = req.body.hdyhau
  const refcode = ""
  const api_key = "kkkkkkkkeeeeeeeeeeeyyyyyyyyyy"
  const v_s = ""

 const userData = new Userdtata({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Userdtata Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));
 }


      }else{
        res.json('Userdtata already exist')
      }


    })
    .catch(function (error) {  });
});


//--     ---      ---   GET     ---      ---     ---

router.route('/gl_api/v2/oauth/token').get((req, res) => {

  oauth_key(Codegen()+Codegen()+Codegen()+Codegen())
   function oauth_key(i) {
    axios.post("http://127.0.0.1:4000/user/find/",{email:req.body.email})
    .then(function (rs){
      if(JSON.stringify(rs.data)==="[]"){res.json("oops!")}else{
       const z = rs.data[0]
      const db_up = {
        "fullname":z.fullname,
        "email":z.email,
        "phone":z.phone,
        "Password":z.Password,
        "Dob":z.Dob,
        "gender":z.gender,
        "hdyhau":z.hdyhau,
        "refcode":z.refcode,
        "api_key":i,
        "v_s":z.v_s
      }

      up_key(db_up)
      }
      })
    .catch(function (error) {  });
    
   }

   function up_key(i) {
    axios.post("http://127.0.0.1:4000/user/up/",i)
    .then(function (rs){
       res.json(i.api_key) })
    .catch(function (error) {  });

   }
   
});

//--     ---      ---   POST     ---      ---     ---

router.route('/gl_api/v2/oauth/token').post((req, res) => {

  oauth_key(Codegen()+Codegen()+Codegen()+Codegen())
   function oauth_key(i) {
    axios.post("http://127.0.0.1:4000/user/find/",{email:req.body.email})
    .then(function (rs){
      if(JSON.stringify(rs.data)==="[]"){res.json("oops!")}else{
       const z = rs.data[0]
      const db_up = {
        "fullname":z.fullname,
        "email":z.email,
        "phone":z.phone,
        "Password":z.Password,
        "Dob":z.Dob,
        "gender":z.gender,
        "hdyhau":z.hdyhau,
        "refcode":z.refcode,
        "api_key":i,
        "v_s":z.v_s
      }

      up_key(db_up)
      }
      })
    .catch(function (error) {  });
    
   }

   function up_key(i) {
    axios.post("http://127.0.0.1:4000/user/up/",i)
    .then(function (rs){
       res.json(i.api_key) })
    .catch(function (error) {  });

   }
   
});

//--     ---      ---   GET     ---      ---     ---


router.route('/gl_api/v2/oauth/login').get((req, res) => {
  
    axios.post("http://127.0.0.1:4000/user/keykey",{api_key:req.body.api_key})
    .then(function (rs){ 
      if(JSON.stringify(rs.data)!="[]"){ 
 if(
  req.body.Password===rs.data[0].Password&&
  req.body.api_key===rs.data[0].api_key ){
res.json(rs.data)
 }else{ 
res.json('Oh no way!')
 }
      }else{
        res.json('Oh no way!')
      }


    })
    .catch(function (error) {  });
});


//--     ---      ---   POST     ---      ---     ---


router.route('/gl_api/v2/oauth/login').post((req, res) => {
  
    axios.post("http://127.0.0.1:4000/user/keykey",{api_key:req.body.api_key})
    .then(function (rs){ 
      if(JSON.stringify(rs.data)!="[]"){ 
 if(
  req.body.Password===rs.data[0].Password&&
  req.body.api_key===rs.data[0].api_key ){
res.json(rs.data)
 }else{ 
res.json('Oh no way!')
 }
      }else{
        res.json('Oh no way!')
      }


    })
    .catch(function (error) {  });
});


router.route('/:id').get((req, res) => {
  Userdtata.findById(req.params.id)
    .then(exercise => res.json(exercise))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/del').post((req, res) => {
  const email = req.body.email;
  Userdtata.findByIdAndDelete({"email":email})
  
    .then(() => res.json('user Removed.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/up').post((req, res) => {
  const email = req.body.email
  Userdtata.findOne({email:email})
    .then(email => {
      email.fullname = req.body.fullname;
      email.email = req.body.email;
      email.phone = req.body.phone;
      email.Password = req.body.Password;
      email.Dob = req.body.Dob;
      email.gender = req.body.gender;
      email.hdyhau = req.body.hdyhau;
      email.refcode = req.body.refcode;
      email.api_key = req.body.api_key;
      email.v_s = req.body.v_s;

      email.save()
        .then(() => res.json('user updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});


module.exports = router;