const router = require('express').Router();
const Startlog = require('./startlog.model');
const axios = require('axios');
const Codegen = require('./Codegen_server');
//const cors = require('cors');



router.route('/').post((req, res) => {
    Startlog.find()
    .then(test => res.json(test))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/del').post((req, res) => {
  const _id = req.body._id;
  Startlog.findByIdAndDelete({"_id":_id})
  
    .then(() => res.json('user Removed.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
  const email  = req.body.email
  const score = req.body.score
  const date = req.body.date
  const startTime = req.body.startTime
  const endTime = req.body.endTime
  const Time = req.body.Time
  const episode = req.body.episode
  const eid = req.body.eid
  const sid = req.body.sid
  const api_key = req.body.api_key

 const userData = new Startlog({email,score,date,startTime,endTime,Time,episode,eid,sid,api_key });

 userData.save()
   .then(() => res.json('scorehistory Aded '))
   .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/up').post((req, res) => {
  const email = req.body.email
  Startlog.findOne({email:email})  
    .then(i => {
  console.log(
    {
     email:req.body.email,
     score:req.body.score,
     date:req.body.date,
     startTime:req.body.startTime,
     endTime:req.body.endTime,
     Time:req.body.Time,
     episode:req.body.episode,
     eid:req.body.eid,
     sid:req.body.sid,
     api_key:req.body.api_key
    }
  )
      i.email = req.body.email;
      i.score = req.body.score;
      i.Date = req.body.Date;
      i.startTime = req.body.startTime;
      i.endTime = req.body.endTime;
      i.Time = req.body.Time;
      i.episode = req.body.episode;
      i.eid = req.body.eid;
      i.sid = req.body.sid;
      i.api_key = req.body.api_key;
;
      i.save()
        .then(() => res.json('user updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/find').post((req, res) => {
  const email = req.body.email;
  Startlog.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


//router.route('/gl_api/v2/history').get((req, res) => {
//  const email = req.body.email;
//  Startlog.find({email:email})
//  .then(user => res.json(user))
//  .catch(err => res.status(400).json('Error: ' + err));
//});

router.route('/gl_api/v2/total').post((req, res) => {
  const email = req.body.email;
  Startlog.aggregate([
  {$match: { email: email }},
  {$group: { _id: "$email", totalScore: {  $sum: { $toInt: "$score" } /* Converts string "20" to integer 20 */ } }}
])
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/histo_num').post((req, res) => {
  const email = req.body.email;
  Startlog.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/ranking_now').post((req, res) => {
  const email = req.body.email;
  Startlog.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;