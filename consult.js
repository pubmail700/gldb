const router = require('express').Router();
const Consult = require('./consult.model');
const axios = require('axios');
const Codegen = require('./Codegen_server');

const nodemailer = require('nodemailer');
//const cors = require('cors');

const consult = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Consultation Booking Confirmation</title>

  <style>
    :root {
      --bg: #f8fbff;
      --bg-soft: #eef5ff;
      --card: rgba(255, 255, 255, 0.88);
      --card-strong: rgba(255, 255, 255, 0.96);
      --border: rgba(64, 110, 194, 0.14);
      --text: #112247;
      --muted: #61759d;
      --accent: #1d4ed8;
      --accent-soft: #38bdf8;
      --shadow: 0 28px 80px rgba(73, 111, 171, 0.14);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }


    .wrap {
      position: absolute;
      left: 0px;
      right: 0px;
      top: 0px;
      bottom: 0px;
      height: 100%;
      width: 100%;
      overflow: hidden;
    }



    .hero {
      height: fit-content;
      width: fit-content;
      position: absolute;
      overflow: hidden;
      text-align: center;
      border-radius: 38px;
      padding: 10%;
      top: 0px;
      bottom: 0px;
      right: 0px;
      left: 0px;
      margin: auto;
      background: var(--card);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px);
    }

    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background:
        linear-gradient(135deg, rgba(255,255,255,0.95), transparent 34%),
        radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.12), transparent 34%);
      pointer-events: none;
    }

    .hero::after {
      content: "";
      position: absolute;
      inset: 18px;
      border-radius: 28px;
      border: 1px solid rgba(255, 255, 255, 0.8);
      pointer-events: none;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      margin-bottom: 28px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid rgba(64, 110, 194, 0.14);
      color: #5472a7;
      font-size: 12px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      position: relative;
      z-index: 1;
    }

    .eyebrow-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-soft));
      box-shadow: 0 0 16px rgba(56, 189, 248, 0.28);
    }

    .logo-row {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-bottom: 34px;
      position: relative;
      z-index: 1;
    }

    .logo-box {
      width: 92px;
      height: 92px;
      border-radius: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
      background: linear-gradient(180deg, #ffffff 0%, #eef6ff 100%);
      border: 1px solid rgba(64, 110, 194, 0.18);
      box-shadow:
        0 20px 40px rgba(56, 98, 171, 0.12),
        inset 0 1px 0 rgba(255, 255, 255, 0.95);
    }


    .company-name {
      width: fit-content;
      margin-top: 16px;
      margin: auto;
      font-size: clamp(22px, 3vw, 30px);
      font-weight: 700;
      letter-spacing: -0.04em;
      color: var(--text);
    }

    h1 {
      font-size: clamp(36px, 5vw, 58px);
      line-height: 0.97;
      letter-spacing: -0.06em;
      max-width: 14ch;
      margin: 0 auto 18px;
      position: relative;
      z-index: 1;
    }

    h1 span {
      color: var(--accent);
    }

    .sub {
      max-width: 600px;
      margin: 0 auto 16px;
      color: gray;
      font-size: 18px;
      line-height: 1.8;
      position: relative;
      z-index: 1;
    }

    .signoff {
      max-width: 560px;
      margin: 0 auto;
      color: #314c7d;
      font-size: 18px;
      line-height: 1.85;
      position: relative;
      z-index: 1;
    }

    .ribbon {
      width: min(640px, 100%);
      margin: 34px auto 0;
      padding: 16px 18px;
      border-radius: 22px;
      background: linear-gradient(135deg, rgba(29, 78, 216, 0.08), rgba(56, 189, 248, 0.08));
      border: 1px solid rgba(64, 110, 194, 0.12);
      color: #4e6695;
      font-size: 14px;
      line-height: 1.7;
      position: relative;
      z-index: 1;
    }

    @media (max-width: 640px) {
      .hero {
        padding: 26px 22px 42px;
        border-radius: 28px;
      }

      .hero::after {
        inset: 12px;
        border-radius: 20px;
      }

      .logo-box {
        width: 84px;
        height: 84px;
      }

      h1 {
        max-width: none;
      }
    }

    #tfbr{
      color: #1d4ed8;
    }
    
body{
      font-family: "Segoe UI", Inter, Arial, sans-serif;
}

  </style>
</head>

<body>
  <center>

  <div class="wrap">
    <div class="wash"></div>
    <div class="wash-two"></div>

    <section class="shell">
      <div class="hero">
        <div class="eyebrow">
          <div class="eyebrow-dot"></div>
          Request confirmed
        </div>

        <div class="logo-row">
          <div class="company-name">Genuslab Technologies</div>
        </div>

        <div  >
        <h1>Thanks for booking a<br><span id="tfbr" >consultation with us!</span></h1>
        </div>

        <p class="sub">
          We've received your request and will be in touch soon to discuss the next steps.
        </p>

        <p class="signoff">
          We're excited to work with you!
        </p>

        <div class="ribbon">
          Your request is in our queue and the team will follow up shortly with the next step.
        </div>
      </div>
    </section>
  </div>
  </center>
</body>
</html>

`


//-------------------------------------------------------------------------------

      async function sendmail(i) {
        const transporter = nodemailer.createTransport({
        service: "gmail",
        host: "smtp.gmail.email",
        //port: 587,
        port: 587,
        secure:true,
        auth: {
            user: "stonexstaga@gmail.com",
            pass: "ciwk kplb jedt broe"
            //user: "support@genuslabtechnologies.com",
            //pass: "nihl umov wcdx fbou"
        }
    });
        const infro = await transporter.sendMail({
            from: "support@genuslabtechnologies.com",
            to: i.email.toString(),
            subject:"Genuslab Consultation",
            html:consult,
        })
        console.log("message sent:" + infro.messageId );
    }

//-------------------------------------------------------------------------------
const tls = require("tls");

function smtpCommand(socket, command = null) {
  return new Promise((resolve, reject) => {
    socket.once("data", (data) => {
      const response = data.toString();
      console.log("SERVER:", response.trim());
      resolve(response);
    });

    if (command) {
      console.log("CLIENT:", command.trim());
      socket.write(command + "\r\n");
    }
  });
}

async function sendEmail({ user, pass, from, to, subject, body }) {
  return new Promise((resolve, reject) => {
    const socket = tls.connect(465, "smtp.gmail.com", async () => {
      try {
        await smtpCommand(socket); // Greeting
        await smtpCommand(socket, "EHLO localhost");
        await smtpCommand(socket, "AUTH LOGIN");
        await smtpCommand(socket, Buffer.from(user).toString("base64"));
        await smtpCommand(socket, Buffer.from(pass).toString("base64"));
        await smtpCommand(socket, `MAIL FROM:<${from}>`);
        await smtpCommand(socket, `RCPT TO:<${to}>`);
        await smtpCommand(socket, "DATA");

        const message = [
          `From: ${from}`,
          `To: ${to}`,
          `Subject: ${subject}`,
          "",
          body,
          "."
        ].join("\r\n");

        await smtpCommand(socket, message);
        await smtpCommand(socket, "QUIT");

        socket.end();
        resolve("Email sent successfully");
      } catch (error) {
        socket.end();
        reject(error);
      }
    });

    socket.on("error", reject);
  });
}

// Example usage
function sendTest() {

sendEmail({
  user: "support@genuslabtechnologies.com",
  pass: "ckhd ndpk xvzf ywqz",
  from: "support@genuslabtechnologies.com",
  to: "pubmail700@gmail.com",
  subject: "Standalone SMTP Test",
  html:consult,
  //body: "Hello from raw SMTP in Node.js!"
})
  .then(console.log)
  .catch(console.error);

  
}

//---------------------------------------------------------

      async function own_mail(i) {

const connz = `

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Consultation Booking Confirmation</title>


  <style>

        .signoff {
      max-width: 560px;
      margin: 0 auto;
      color: #314c7d;
      font-size: 18px;
      line-height: 1.85;
      position: relative;
      z-index: 1;
    }

body{
      font-family: "Segoe UI", Inter, Arial, sans-serif;
}


  </style>

</head>

<body>


      <div class="hero">
        <div class="eyebrow">
          <h2>
            Consultation Booking
          </h2>
         
        </div>

        <div class="logo-row">
            <div class="signoff"  > Name:- ${i.fullname} </div> 
            <div class="signoff"  > company:- ${i.company} </div> 
            <div class="signoff"  > email:- ${i.email} </div> 
            <div class="signoff"  > project:- ${i.project} </div> 
            
        </div>
        
  </div>
</body>
</html>
`
        const transporter = nodemailer.createTransport({
        service: "gmail",
        host: "smtp.gmail.email",
        //port: 587,
        port: 465,
        secure:false,
        auth: {
            user: "support@genuslabtechnologies.com",
            pass: 'ckhd ndpk xvzf ywqz'
        }
    });
        const infro = await transporter.sendMail({
            from: "support@genuslabtechnologies.com",
            to: "support@genuslabtechnologies.com",
            subject:`New consultation  `,
            html:connz,
        })
        console.log("message sent:" + infro.messageId );
    }


//---------------------------------------------------------

router.route('/').post((req, res) => {
    Consult.find()
    .then(test => res.json(test))
    .catch(err => res.status(400).json('Error: ' + err));
});

//---------------------------------------------------------

function Scc(i) { axios.post("https://ziflis.mfl.gov.zm/bck/consult/gl_api/v2/smtp",i)
 .then(function (res){  console.log("Done") } ).catch(function (error) {  }); }

router.route('/gl_api/v2/smtp').post((req, res) => {
  const wat12hr = new Date().toLocaleString("en-US", {
  timeZone: "Africa/Lagos",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",                                                                                                                                                                                                                                
  fractionalSecondDigits: 3, // This adds the milliseconds
  hour12: true
});

  const fullname = req.body.fullname
  const company = req.body.company
  const email = req.body.email
  const project = req.body.project

  const data = {
   "fullname":fullname,
   "company":company,
   "email":email,
   "project":project
  }
  
    Scc(req.body)
    sendmail(data)
    console.log(req.body)
    //own_mail(data)
    console.log(wat12hr+" Sending.. ....")

 const userData = new Consult({fullname,company,email,project});

 userData.save()
   .then(() => res.json('Consult Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));;
});

router.route('/find').post((req, res) => {
  const email = req.body.email;
  Consult.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/api_key').post((req, res) => {
  const api_key = req.body.api_key;
  Consult.find({api_key:api_key})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/keykey').post((req, res) => {
  const api_key = req.body.api_key;
  Consult.find({api_key:api_key})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/len').post((req, res) => {
  Consult.countDocuments()
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/log').post((req, res) => {
  const email = req.body.email;
  Consult.find({email:email})
  .then(user => res.json(user))
  .catch(err => res.status(400).json('Error: ' + err));
});


router.route('/rand').post((req, res) => {
  Consult.aggregate()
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

 const userData = new Consult({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Consult Registration sucessful'))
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

 const userData = new Consult({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Consult Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));
 }


      }else{
        res.json('Consult already exist')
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

 const userData = new Consult({fullname,email,phone,Password,Dob,gender,hdyhau,refcode,api_key,v_s });

 userData.save()
   .then(() => res.json('Consult Registration sucessful'))
   .catch(err => res.status(400).json('Error: ' + err));
 }


      }else{
        res.json('Consult already exist')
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
  Consult.findById(req.params.id)
    .then(exercise => res.json(exercise))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/del').post((req, res) => {
  const _id = req.body._id;
  Consult.findByIdAndDelete({"_id":_id})
  
    .then(() => res.json('user Removed.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/up').post((req, res) => {
  const email = req.body.email
  Consult.findOne({email:email})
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