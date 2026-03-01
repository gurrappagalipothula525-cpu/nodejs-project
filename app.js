const express = require("express");
const dotEnv = require('dotenv');
const bodyParser=require('body-parser');
const routersArray=require('./app-router')
const app =express();
const PORT=5000;
const empRoutes=require('./routes/empRouter');
const env=require("./environment/envirinment");
const cors=require('cors');
const corsOrigin ={
  origin:'http://localhost:3000', //or whatever port your frontend is using
  credentials:true,            
  optionSuccessStatus:200
}
app.use(cors())

const  mongooes= require('mongoose');
dotEnv.config();
app.use(bodyParser.json())
// password  ===== e@QGQ5U5mVSStH7
mongooes.connect("mongodb+srv://guru:123@cluster0.nxiig.mongodb.net/sample")
// mongooes.connect(process.env.MONGO_URL)
.then(()=>{
console.log("Connected Successfully")
})
.catch((error)=>{
  console.log(error)

})



// var MongoClient = require('mongodb').MongoClient;
// var url = "mongodb://localhost:27017/";

// MongoClient.connect(url, function(err, db) {
 
//   if (err) throw err;
//   var dbo = db.db("sample");
//   //Find the first document in the customers collection:
//   dbo.collection("employee").findOne({}, function(err, result) {
//     if (err) throw err;
//     console.log(result.name);
//     console.log("working")
//     db.close();
//   });
// });

              




app.use('/',empRoutes)

app.listen(PORT,()=>{
  console.log("Server Started at",PORT)
  // app.get("/status", (request, response) => {
  //   const status = {
  //      "Status": "Running"
  //   };
    
})

// const PORT = process.env.PORT || 3001;
// const app = express ();
// app.use(express.json());
// app.listen(PORT, () => {
//     console.log("Server Listening on PORT:", PORT);
//   });
//   app.get("/status", (request, response) => {
//     const status = {
//        "Status": "Running"
//     };
    
//     response.send(status);
//  });
//  const { MongoClient } = require("mongodb");
// // Replace the uri string with your connection string.
// const uri = `mongodb://Gurunithin:Guru123@clusters.mangodb.net/admin`
// // const uri = `mongodb://gurunithin:Guru123@localhost:27017/streamhatchet?directConnection=true&authSource=admin&replicaSet=replicaset&retryWrites=true`
// const client = new MongoClient(uri);
// async function run() {
//   try {
//     const database = client.db('Clusters');
//     const movies = database.collection('movies');
//     // Query for a movie that has the title 'Back to the Future'
//     const query = { title: 'Back to the Future' };
//     const movie = await movies.findOne(query);
//     console.log(movie);
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);
//  module.exports = app;