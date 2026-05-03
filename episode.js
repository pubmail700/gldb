const router = require('express').Router();
const Episode = require('./episode.model');
const axios = require('axios');
const Codegen = require('./Codegen_server');
//const cors = require('cors');

//router.route('/').post((req, res) => {
//    Episode.find()
//    .then(test => res.json(test))
//    .catch(err => res.status(400).json('Error: ' + err));
//});



router.route('/').post((req, res) => {
  const Date = req.body.Date
  const firstevent = req.body.firstevent
  const startTime = req.body.startTime
  const Time = req.body.Time
  const episode = req.body.episode
  const eid = req.body.eid
  const api_key = req.body.api_key

 const userData = new Episode({ Date,firstevent,startTime,Time,episode,eid,api_key });

 userData.save()
   .then(() => res.json('scorehistory Aded '))
   .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/gl_api/v2/history').post((req, res) => {
  const email = req.body.email;
  Episode.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


//router.route('/gl_api/v2/history').get((req, res) => {
//  const email = req.body.email;
//  Episode.find({email:email})
//  .then(user => res.json(user))
//  .catch(err => res.status(400).json('Error: ' + err));
//});

router.route('/gl_api/v2/total').post((req, res) => {
  const email = req.body.email;
  Episode.aggregate([
  {$match: { email: email }},
  {$group: { _id: "$email", totalScore: {  $sum: { $toInt: "$score" } /* Converts string "20" to integer 20 */ } }}
])
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/histo_num').post((req, res) => {
  const email = req.body.email;
  Episode.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/gl_api/v2/ranking_now').post((req, res) => {
  const email = req.body.email;
  Episode.countDocuments({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;