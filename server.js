const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const https = require('https'); 
//const router = require('express').Router();
const mongoose = require('mongoose');

const { MongoClient, ServerApiVersion } = require('mongodb');

//const uri = "mongodb+srv://pubmail700:tetraxi123@cluster0.p3gipyf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const uri = "mongodb+srv://pubmail700:tetraxi123@cluster0.p3gipyf.mongodb.net/?appName=Cluster0"
//const uri = "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.8";



const app = express();
//const portX = process.env.PORT || 4000;
const port = 4000;


app.use(cors());
app.use(express.json());

//const uri = process.env.ATLAS_URI;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
require('dotenv').config({ path: './.env' });


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true});


const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

const user = require('./user');
const consult = require('./consult');
const subscribe = require('./subscribe');
const userdata = require('./userdata');
const episode = require('./episode');
const startlog = require('./startlog');
const scorehistory = require('./scorehistory');


app.use('/user',user);
app.use('/consult',consult);
app.use('/subscribe',subscribe);
app.use('/userdata',userdata);
app.use('/episode',episode);
app.use('/startlog',startlog);
app.use('/scorehistory',scorehistory);


//const sslserver = https.createServer({
//  key: fs.readFileSync(path.join(__dirname, './certs/key.pem')), // Replace with your key file path
//  cert: fs.readFileSync(path.join(__dirname, './certs/cert.pem')) // Replace with your certificate file path
//},app)


//sslserver.listen(443, ()=> console.log("Secure server is running on port: "+443))

//for (let i = qs.length - 1; i > 0; i--) {
//  const j = Math.floor(Math.random() * (i + 1));
//  [qs[i], qs[j]] = [qs[j], qs[i]]; // Swap elements
//}
//
//// 3. Select the first 10 elements
//const random10Items = qs.slice(0, 10);
//
//// 4. Convert back to JSON string (optional)
//const random10Json = JSON.stringify(random10Items, null, 2);


app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
 // console.log(random10Json);
}); 


//----------------------------------------------------

/*


const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://pubmail700:<password>@cluster0.jrletgw.mongodb.net/?retryWrites=true&w=majority";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);




*/

 