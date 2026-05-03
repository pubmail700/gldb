const router = require('express').Router();
const Scorehistory = require('./scorehistory.model');
const axios = require('axios');
const Codegen = require('./Codegen_server');
//const cors = require('cors');

router.route('/').post((req, res) => {
    Scorehistory.find()
    .then(test => res.json(test))
    .catch(err => res.status(400).json('Error: ' + err));
});



router.route('/addscore').post((req, res) => {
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

 const userData = new Scorehistory({email,score,date,startTime,endTime,Time,episode,eid,sid,api_key });

 userData.save()
   .then(() => res.json('scorehistory Aded '))
   .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/up').post((req, res) => {
  const email = req.body.email
  User.findOne({email:email})
    .then(email => {
      email.email = req.body.email;
      email.score = req.body.score;
      email.date = req.body.date;
      email.startTime = req.body.startTime;
      email.endTime = req.body.endTime;
      email.Time = req.body.Time;
      email.episode = req.body.episode;
      email.eid = req.body.eid;
      email.sid = req.body.sid;
      email.api_key = req.body.api_key;
;
      email.save()
        .then(() => res.json('user updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/gl_api/v2/history').post((req, res) => {
  const email = req.body.email;
  Scorehistory.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


//router.route('/gl_api/v2/history').get((req, res) => {
//  const email = req.body.email;
//  Scorehistory.find({email:email})
//  .then(user => res.json(user))
//  .catch(err => res.status(400).json('Error: ' + err));
//});

router.route('/gl_api/v2/total').post((req, res) => {
  const email = req.body.email;
  Scorehistory.aggregate([
  {$match: { email: email }},
  {$group: { _id: "$email", totalScore: {  $sum: { $toInt: "$score" } /* Converts string "20" to integer 20 */ } }}
])
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/histo_num').post((req, res) => {
  const email = req.body.email;
  Scorehistory.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/ranking_now').post((req, res) => {
  const email = req.body.email;
  Scorehistory.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;