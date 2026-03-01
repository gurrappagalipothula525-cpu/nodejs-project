const mongoose= require('mongoose')
 const usersScheema = new mongoose.Schema({
    // name , phone,address,
    userName:{
        type:String,
        required:true
    },
    password:{
        type:Number,
        required:true,
    },
    email:{
        type:String,
        required:true,
    }
})
module.exports=mongoose.model('Users',usersScheema) 